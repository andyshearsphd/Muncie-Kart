// Muncie Kart: screens, HUD and the main loop. The racing itself lives in the engine.
import { LowResRenderer, Input, Race, SpriteBaker, Track, Sfx, Haptics, STEP, drawItemIcon, ITEM_LABEL, TrackData, SURFACES } from '../engine/src/index.js';
import { ROSTER, BOSSES, CLASS_INFO, rivalsOf } from './roster.js';
import { TRACKS, loadMyTrack } from './tracks/index.js';
import { MODELS } from './models.js';
import { CUPS, KNOCKOUT, MODES, POINTS, SPEEDS } from './cups.js';
import { mirror } from './mirror.js';
import { TownMap } from './map.js';
import { save } from './save.js';
import { songFor } from './songs.js';
import { VERSION } from './version.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

const screens = Object.fromEntries(['loading', 'title', 'modes', 'select', 'cups', 'bosses', 'tracks', 'pause', 'results', 'podium'].map((k) => [k, $(k)]));
function show(name) {
  for (const [k, el] of Object.entries(screens)) el.classList.toggle('show', k === name);
}
const hud = $('hud');

const ordinal = (n) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
const fmtTime = (t) => {
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, '0')}`;
};
const shuffle = (a) => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// How fast karts run is set per speed class in cups.js.
const CAMERA = { dist: 7.4, height: 3.3, fov: 64, fovSpeed: 12, fovBoost: 10 };

let settings = { sound: true, music: true, haptics: true };
try {
  Object.assign(settings, JSON.parse(localStorage.getItem('muncie-kart-settings') || '{}'));
} catch (e) { /* storage can be unavailable */ }
const saveSettings = () => {
  try { localStorage.setItem('muncie-kart-settings', JSON.stringify(settings)); } catch (e) { /* ignore */ }
};
const sfx = new Sfx({ sound: settings.sound, music: settings.music });
const haptics = new Haptics({ enabled: settings.haptics });

let renderer;
let input;
let track;
const atlases = new Map();
const bossAtlases = new Map();
let race = null;
let state = 'loading'; // loading, menu, race, paused
let pick = ROSTER.some((r) => r.id === save.data.racer) ? save.data.racer : ROSTER[0].id;
let trackPick = TRACKS[0].id;
let mode = 'single';
let speed = SPEEDS[save.data.speed] ? save.data.speed : 'crosstown';
let flipped = !!save.data.mirror;
let run = null; // the cup, knockout or boss race in progress
let lapTimes = [];
let map = null;
let menuT = 0;
let acc = 0;
let resultsShown = false;
let lastCount = '';
let rollSound = -1;

const allTracks = () => {
  const mine = loadMyTrack();
  return mine ? [...TRACKS, mine] : TRACKS;
};
const trackDef = (id) => allTracks().find((t) => t.id === id) || TRACKS[0];
// Cups whose four tracks all exist.
const READY = CUPS.filter((c) => c.tracks.every((id) => TRACKS.some((t) => t.id === id)));
const racer = (id) => ROSTER.find((r) => r.id === id);
// Best times are kept per track, speed and direction.
const recordKey = (id = trackPick) => `${id}|${speed}${flipped ? '|m' : ''}`;

function useTrack(id) {
  const def = trackDef(id);
  trackPick = def.id;
  if (track && track.def.id === def.id && !!track.def.mirrored === flipped && def.id !== 'mine') return;
  track = new Track(flipped ? mirror(def) : def);
  prepMap();
}

// ---------- setting up a race ----------

const entryFor = (r, extra = {}) => ({ id: r.id, name: r.name, cls: r.cls, color: r.color, atlas: atlases.get(r.id), ...extra });

/** Seven opponents: the player's two rivals, then whoever turns up. */
function pickField(playerId) {
  const rivals = rivalsOf(playerId);
  const rest = shuffle(ROSTER.filter((r) => r.id !== playerId && !rivals.includes(r.id)));
  return shuffle([...rivals.map(racer), ...rest.slice(0, 7 - rivals.length)]);
}

function makeRace(playerId, menu = false) {
  if (race) race.dispose();
  const me = entryFor(racer(playerId), { isPlayer: true });
  const rivals = rivalsOf(playerId);
  const cpu = (r) => entryFor(r, { rival: rivals.includes(r.id) });
  const S = SPEEDS[speed];
  const opts = { renderer, track, input, speedScale: S.scale, difficulty: S.difficulty, camera: CAMERA, items: true, itemAggro: 0.28 + S.difficulty * 0.45, models: MODELS };
  const filled = save.data.holes[track.def.id] || [];
  opts.potholes = { filled, live: false };
  let entries;
  if (menu || mode === 'single') entries = [...pickField(playerId).map(cpu), me];
  else if (mode === 'trial') {
    entries = [me];
    opts.boxes = false;
    opts.record = true;
    const g = save.ghost(recordKey());
    if (g && atlases.has(g.racer)) opts.ghost = { data: g.data, atlas: atlases.get(g.racer), cls: 'medium' };
  } else if (mode === 'patrol') {
    entries = [...pickField(playerId).map(cpu), me];
    opts.potholes.live = true;
  } else if (mode === 'boss') {
    const b = BOSSES[run.boss];
    entries = [entryFor(b, { id: `boss-${b.id}`, atlas: bossAtlases.get(b.id), scale: b.scale, gear: b.gear, skill: 0.75 + S.difficulty * 0.25, rival: true, shortcuts: 0.7 }), me];
    opts.itemAggro = 0.8;
    opts.difficulty = 0.55 + S.difficulty * 0.45;
  } else if (mode === 'gp') {
    // After the first race the standings set the grid.
    entries = run.field.map((id) => (id === playerId ? me : cpu(racer(id))));
  } else if (mode === 'knockout') {
    entries = run.field.map((id) => (id === playerId ? me : cpu(racer(id))));
    opts.laps = 1;
  }
  opts.seed = Math.floor(Math.random() * 1e6);
  race = new Race({ ...opts, entries });
  if (mode === 'trial' && !menu) { race.player.item = 'boost3'; race.player.itemCount = 3; }
  lastCount = '';
  lastIcon = '';
  resultsShown = false;
  lapTimes = [];
  acc = 0;
  for (const k of Object.keys(last)) delete last[k];
}

function startRace() {
  if (mode === 'gp') useTrack(run.cup.tracks[run.at]);
  else if (mode === 'knockout') useTrack(run.tracks[run.at]);
  else useTrack(trackPick);
  makeRace(pick);
  state = 'race';
  show(null);
  hud.classList.add('show');
  hud.classList.toggle('trial', mode === 'trial');
  input.showTouch(true);
  sfx.setSong(songFor(mode === 'boss' ? 'boss' : track.def.id), false);
  const say = {
    gp: () => `RACE ${run.at + 1} OF 4`,
    knockout: () => `GATE ${run.at + 1}: ${run.field.length > 2 ? 'LAST TWO ARE OUT' : 'WINNER TAKES ALL'}`,
    boss: () => BOSSES[run.boss].line,
    patrol: () => 'FILL ALL 8 POTHOLES AND WIN',
    trial: () => (race.ghost ? 'BEAT YOUR GHOST' : 'SET A TIME'),
  }[mode];
  const rv = race.karts.filter((k) => k.rival && mode !== 'boss').map((k) => k.name.toUpperCase());
  toast(say ? say() : rv.length ? `RIVALS: ${rv.join(' AND ')}` : track.name.toUpperCase(), 3);
}

/** Begin whatever the current mode needs. */
function begin(what) {
  if (mode === 'gp') run = { cup: what, at: 0, points: {}, field: [...pickField(pick).map((r) => r.id), pick] };
  else if (mode === 'boss') { run = { cup: what, boss: what.boss }; trackPick = what.bossTrack; } else if (mode === 'knockout') run = { at: 0, tracks: shuffle(KNOCKOUT)[0].filter((id) => TRACKS.some((t) => t.id === id)), field: [...pickField(pick).map((r) => r.id), pick] };
  else run = {};
  startRace();
}

// ---------- screens ----------

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

function buildModes() {
  const grid = $('mode-grid');
  grid.innerHTML = '';
  for (const [id, m] of Object.entries(MODES)) {
    const c = el('button', 'mode');
    c.dataset.id = id;
    c.append(el('span', 'nm', m.name), el('span', 'bl', m.note));
    c.addEventListener('click', () => { mode = id; buildSelect(); show('select'); });
    grid.appendChild(c);
  }
  buildSpeeds();
}

function buildSpeeds() {
  const row = $('speed-row');
  row.innerHTML = '';
  for (const [id, sp] of Object.entries(SPEEDS)) {
    const b = el('button', `mid${id === speed ? ' on' : ''}`, sp.name);
    b.title = sp.note;
    b.addEventListener('click', () => { speed = save.data.speed = id; save.write(); buildSpeeds(); });
    row.appendChild(b);
  }
  const m = el('button', `mid${flipped ? ' on' : ''}`, flipped ? 'MIRRORED' : 'MIRROR OFF');
  m.addEventListener('click', () => { flipped = save.data.mirror = !flipped; save.write(); buildSpeeds(); });
  row.appendChild(m);
}

function buildSelect() {
  const grid = $('grid');
  if (grid.children.length !== ROSTER.length) {
    grid.innerHTML = '';
    for (const r of ROSTER) {
      const card = el('div', 'card');
      card.dataset.id = r.id;
      card.append(atlases.get(r.id).frameCanvas(8), el('div', 'nm', r.name), el('div', 'cl', CLASS_INFO[r.cls].label));
      card.addEventListener('click', () => { setPick(r.id); sfx.play('horn', ROSTER.indexOf(r)); });
      grid.appendChild(card);
    }
  }
  setPick(pick);
}

function setPick(id) {
  pick = id;
  save.data.racer = id;
  for (const c of $('grid').children) c.classList.toggle('sel', c.dataset.id === id);
  const r = racer(id);
  const rv = rivalsOf(id).map((x) => racer(x).name).join(' and ');
  $('pick-info').textContent = `${r.name}: ${CLASS_INFO[r.cls].label} kart, ${CLASS_INFO[r.cls].note.toLowerCase()}. Rivals: ${rv}.`;
}

function chooseWhere() {
  save.write();
  if (mode === 'gp') { buildCups(); show('cups'); } else if (mode === 'boss') { buildBosses(); show('bosses'); } else if (mode === 'knockout') begin();
  else { buildTracks(); show('tracks'); }
}

const MEDAL = ['', '1ST', '2ND', '3RD'];
function buildCups() {
  const grid = $('cup-grid');
  grid.innerHTML = '';
  for (const cup of READY) {
    const c = el('div', 'tcard');
    const best = save.data.cups[`${cup.id}|${speed}${flipped ? '|m' : ''}`];
    const list = el('div', 'bl');
    list.innerHTML = cup.tracks.map((t) => `<div>${trackDef(t).short}</div>`).join('');
    c.append(el('div', 'nm', cup.name), el('div', 'tag', cup.tag), list, el('div', `medal m${best || 0}`, best ? (MEDAL[best] || `${best}TH`) : 'NOT RACED YET'));
    c.addEventListener('click', () => begin(cup));
    grid.appendChild(c);
  }
}

function buildBosses() {
  const grid = $('boss-grid');
  grid.innerHTML = '';
  for (const cup of READY) {
    const b = BOSSES[cup.boss];
    const c = el('div', 'tcard');
    c.append(bossAtlases.get(b.id).frameCanvas(8), el('div', 'nm', b.name), el('div', 'bl', `"${b.line}"`), el('div', 'tag', trackDef(cup.bossTrack).short), el('div', `medal m${save.data.boss[b.id] ? 1 : 0}`, save.data.boss[b.id] ? 'BEATEN' : 'STILL AT LARGE'));
    c.addEventListener('click', () => begin(cup));
    grid.appendChild(c);
  }
}

// Draw a track's outline, for the menu.
function trackPicture(def, w = 260, h = 160) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  const t = new TrackData(flipped ? mirror(def) : def);
  const b = t.bounds;
  const s = Math.min((w - 36) / (b.maxX - b.minX), (h - 36) / (b.maxZ - b.minZ));
  const X = (v) => w / 2 + (v - (b.minX + b.maxX) / 2) * s;
  const Z = (v) => h / 2 + (v - (b.minZ + b.maxZ) / 2) * s;
  x.lineJoin = x.lineCap = 'round';
  const line = (P, wide, color, close) => {
    x.strokeStyle = color;
    x.lineWidth = wide;
    x.beginPath();
    for (let i = 0; i < P.N; i += 4) x.lineTo(X(P.px[i]), Z(P.pz[i]));
    if (close) x.closePath();
    x.stroke();
  };
  for (const B of t.branches) { line(B, 9, '#3d1a63'); line(B, 4, '#ffd23f'); }
  line(t, 14, '#3d1a63', true);
  x.lineWidth = 8;
  for (let i = 0; i < t.N; i += 4) {
    x.strokeStyle = t.surf[i] === 'asphalt' ? '#ffffff' : SURFACES[t.surf[i]].base;
    x.beginPath();
    x.moveTo(X(t.px[i]), Z(t.pz[i]));
    x.lineTo(X(t.px[(i + 5) % t.N]), Z(t.pz[(i + 5) % t.N]));
    x.stroke();
  }
  x.save();
  x.translate(X(t.px[0]), Z(t.pz[0]));
  x.rotate(Math.atan2(t.tz[0], t.tx[0]));
  x.fillStyle = '#e63946';
  x.fillRect(-3, -9, 6, 18);
  x.restore();
  return c;
}

function buildTracks() {
  if (!map) map = new TownMap($('town-map'), { onPick: (id) => pickTrack(id) });
  map.setTracks(allTracks(), save.data.holes);
  pickTrack(trackPick);
}

function pickTrack(id) {
  const def = trackDef(id);
  trackPick = def.id;
  map?.select(def.id);
  const box = $('track-info');
  box.innerHTML = '';
  const best = save.data.best[recordKey()];
  const holes = (save.data.holes[def.id] || []).filter(Boolean).length;
  const facts = el('div', 'facts');
  if (mode === 'patrol') facts.textContent = `POTHOLES FILLED ${holes}/8${save.data.patrol[def.id] ? '  PATROL DONE' : ''}`;
  else facts.textContent = best ? `BEST RACE ${fmtTime(best)}` : 'NO TIME YET';
  box.append(trackPicture(def, 240, 130), el('div', 'nm', def.short || def.name), el('div', 'bl', def.blurb || ''), facts);
}

function toMenu(screen) {
  sfx.resume();
  state = 'menu';
  hud.classList.remove('show');
  input.showTouch(false);
  sfx.setSong(null);
  useTrack(trackPick);
  makeRace(pick, true);
  if (screen === 'tracks') buildTracks();
  if (screen === 'modes') buildModes();
  show(screen);
}

// ---------- results ----------

function resultRows(rows) {
  const list = $('res-list');
  list.innerHTML = '';
  for (const [left, right, mine, out] of rows) {
    const li = document.createElement('li');
    li.className = `${mine ? 'me' : ''}${out ? ' out' : ''}`;
    li.append(el('span', '', left), el('span', '', right));
    list.appendChild(li);
  }
}
function resultButtons(list) {
  const row = $('res-buttons');
  row.innerHTML = '';
  list.forEach(([text, fn], k) => {
    const b = el('button', k ? 'mid' : 'big', text);
    b.addEventListener('click', fn);
    row.appendChild(b);
  });
}
const note = (text) => { $('res-note').textContent = text; };

function showResults() {
  resultsShown = true;
  hud.classList.remove('show');
  drawFx(0);
  const res = race.results();
  const me = res.find((r) => r.isPlayer);
  const won = me.place === 1;
  $('res-title').textContent = won ? 'YOU WIN!' : `YOU FINISHED ${ordinal(me.place).toUpperCase()}`;
  note('');
  const timeOf = (r) => (r.time != null ? fmtTime(r.time) : 'still racing');
  const plain = () => resultRows(res.map((r) => [`${ordinal(r.place)}  ${r.name}`, timeOf(r), r.isPlayer]));
  const newBest = mode !== 'knockout' && mode !== 'boss' && race.laps === track.laps && save.best('best', recordKey(), me.time);
  const again = ['RACE AGAIN', startRace];
  const leave = ['CHANGE TRACK', () => toMenu('tracks')];
  const quit = ['MAIN MENU', () => toMenu('modes')];
  if (mode === 'trial') {
    $('res-title').textContent = newBest ? 'NEW BEST TIME!' : fmtTime(me.time);
    const best = save.data.best[recordKey()];
    resultRows([...lapTimes.map((t, k) => [`Lap ${k + 1}`, fmtTime(t), false]), ['Total', fmtTime(me.time), true], ['Best', fmtTime(best), false]]);
    const old = save.ghost(recordKey());
    if (!old || me.time < old.time) {
      if (save.setGhost(recordKey(), { racer: pick, time: me.time, data: race.recorder.data })) note('Your ghost is saved. Race again to chase it.');
    } else note(`Your ghost was ${(me.time - old.time).toFixed(2)} seconds faster.`);
    resultButtons([again, leave, quit]);
  } else if (mode === 'patrol') {
    const flags = race.potholes.flags;
    save.data.holes[track.def.id] = flags;
    const n = flags.filter(Boolean).length;
    if (n === 8 && won) save.data.patrol[track.def.id] = true;
    save.write();
    plain();
    note(n === 8 ? (won ? 'All eight filled and a win. This street is fixed for good.' : 'All eight are filled. Now win it to finish the patrol.') : `${n} of 8 filled. They stay filled, so come back for the rest.`);
    resultButtons([again, leave, quit]);
  } else if (mode === 'boss') {
    const b = BOSSES[run.boss];
    if (won) { save.data.boss[b.id] = true; save.write(); }
    $('res-title').textContent = won ? `YOU BEAT ${b.name.toUpperCase()}!` : `${b.name.toUpperCase()} WINS`;
    plain();
    note(won ? 'Muncie is a little safer today.' : `"${b.line}"`);
    resultButtons([[won ? 'RACE AGAIN' : 'REMATCH', startRace], ['OTHER BOSSES', () => { toMenu('bosses'); buildBosses(); }], quit]);
  } else if (mode === 'gp') {
    res.forEach((r, k) => { run.points[r.id] = (run.points[r.id] || 0) + POINTS[k]; });
    const order = Object.entries(run.points).sort((a, b) => b[1] - a[1] || res.findIndex((r) => r.id === a[0]) - res.findIndex((r) => r.id === b[0]));
    run.field = order.map(([id]) => id);
    const got = Object.fromEntries(res.map((r, k) => [r.id, POINTS[k]]));
    resultRows(order.map(([id, p], k) => [`${ordinal(k + 1)}  ${racer(id).name}`, `+${got[id]}  =  ${p}`, id === pick]));
    run.at++;
    note(run.at < 4 ? `Next: ${trackDef(run.cup.tracks[run.at]).short}` : 'That is the cup.');
    resultButtons(run.at < 4 ? [['NEXT RACE', startRace], quit] : [['PODIUM', showPodium]]);
  } else if (mode === 'knockout') {
    const final = run.field.length <= 2;
    const cut = final ? 1 : 2;
    const safe = res.length - cut;
    resultRows(res.map((r, k) => [`${ordinal(r.place)}  ${r.name}`, k < safe ? (final ? 'CHAMPION' : 'SAFE') : 'OUT', r.isPlayer, k >= safe]));
    const alive = me.place <= safe;
    run.field = res.slice(0, safe).map((r) => r.id);
    const finish = final ? me.place : res.length - (res.length - me.place);
    if (!alive || final) save.best('knockout', speed, finish);
    run.at++;
    $('res-title').textContent = final ? (alive ? 'CROSSTOWN CHAMPION!' : 'SO CLOSE. 2ND PLACE') : alive ? `${ordinal(me.place).toUpperCase()}. YOU ARE THROUGH!` : 'KNOCKED OUT';
    note(alive && !final ? `Next gate: ${trackDef(run.tracks[run.at]).short}` : `Your best finish: ${ordinal(save.data.knockout[speed] ?? finish)}`);
    resultButtons(alive && !final ? [['KEEP GOING', startRace], quit] : [['NEW RUN', () => begin()], quit]);
  } else {
    plain();
    const rv = race.karts.filter((k) => k.rival);
    const beat = rv.filter((k) => race.placeOf(k) > me.place).length;
    note(newBest ? 'New best time for this track.' : rv.length ? (beat === rv.length ? 'You beat both your rivals.' : beat ? 'You beat one of your rivals.' : `${rv[0].name} will not let you forget this.`) : '');
    resultButtons([again, leave, ['CHANGE RACER', () => { toMenu('select'); }], quit]);
  }
  input.showTouch(false);
  sfx.play(won ? 'win' : 'finish');
  show('results');
}

// Podium poses: the winner spins and bounces, the others wave the front of the kart about.
function winPose(id, place) {
  const atlas = atlases.get(id);
  const frames = Array.from({ length: 16 }, (_, k) => atlas.frameCanvas(k));
  const c = document.createElement('canvas');
  c.width = frames[0].width;
  c.height = frames[0].height;
  if (place === 0) c.className = 'jump';
  let n = 0;
  const paint = () => {
    if (n && !c.isConnected) { clearInterval(timer); return; }
    const x = c.getContext('2d');
    x.clearRect(0, 0, c.width, c.height);
    x.drawImage(frames[place === 0 ? (8 + n) % 16 : 8 + [0, 1, 0, -1][Math.floor(n / 2) % 4]], 0, 0);
    n++;
  };
  const timer = setInterval(paint, 110);
  paint();
  return c;
}

function showPodium() {
  const order = Object.entries(run.points).sort((a, b) => b[1] - a[1] || run.field.indexOf(a[0]) - run.field.indexOf(b[0]));
  const place = order.findIndex(([id]) => id === pick) + 1;
  save.best('cups', `${run.cup.id}|${speed}${flipped ? '|m' : ''}`, place);
  const box = $('podium-blocks');
  box.innerHTML = '';
  for (const k of [1, 0, 2]) {
    const [id, p] = order[k];
    const col = el('div', `step s${k + 1}${id === pick ? ' me' : ''}`);
    col.append(winPose(id, k), el('div', 'block', String(k + 1)), el('div', 'nm', racer(id).name), el('div', 'bl', `${p} points`));
    box.appendChild(col);
  }
  $('podium-title').textContent = place === 1 ? `YOU WON ${run.cup.name}!` : place <= 3 ? `${ordinal(place).toUpperCase()} IN ${run.cup.name}` : `${ordinal(place).toUpperCase()} PLACE. RUN IT BACK?`;
  const conf = $('confetti');
  conf.innerHTML = '';
  if (place <= 3) for (let k = 0; k < 60; k++) { const c = el('i'); c.style.cssText = `left:${(k * 37) % 100}%;background:${['#ffd23f', '#8e44ad', '#e63946', '#3a8fdc', '#2fbf71'][k % 5]};animation-delay:${(k % 12) * -0.35}s;animation-duration:${2.6 + (k % 5) * 0.4}s`; conf.appendChild(c); }
  $('btn-podium-boss').textContent = `RACE ${BOSSES[run.cup.boss].name.toUpperCase()}`;
  sfx.setSong(null);
  sfx.play('win');
  show('podium');
}

function setPaused(on) {
  if (on && state === 'race') {
    state = 'paused';
    input.showTouch(false);
    sfx.update(null, 1, false);
    sfx.suspend();
    drawFx(0);
    show('pause');
  } else if (!on && state === 'paused') {
    state = 'race';
    sfx.resume();
    input.showTouch(true);
    show(null);
  }
}

// ---------- settings, sound, haptics ----------

const SETTING_LABELS = { sound: 'SOUND', music: 'MUSIC', haptics: 'HAPTICS' };
function buildSettings() {
  for (const id of ['settings-title', 'settings-pause']) {
    const box = $(id);
    box.innerHTML = '';
    for (const key of Object.keys(SETTING_LABELS)) {
      const b = document.createElement('button');
      b.className = 'mid';
      b.dataset.key = key;
      b.addEventListener('click', () => {
        settings[key] = !settings[key];
        if (key === 'sound') sfx.setSound(settings.sound);
        if (key === 'music') sfx.setMusic(settings.music);
        if (key === 'haptics') {
          haptics.enabled = settings.haptics;
          haptics.play('tick');
        }
        saveSettings();
        refreshSettings();
      });
      box.appendChild(b);
    }
  }
  refreshSettings();
}
function refreshSettings() {
  for (const b of document.querySelectorAll('.settings button')) {
    const on = settings[b.dataset.key];
    b.textContent = `${SETTING_LABELS[b.dataset.key]} ${on ? 'ON' : 'OFF'}`;
    b.classList.toggle('off', !on);
  }
}

// Browsers only allow sound after a tap, so the first touch or key press unlocks it.
function unlockAudio() {
  sfx.unlock();
  if (sfx.ready) {
    sfx.startMusic();
    window.removeEventListener('pointerdown', unlockAudio);
    window.removeEventListener('keydown', unlockAudio);
    window.removeEventListener('touchend', unlockAudio);
  }
}
window.addEventListener('pointerdown', unlockAudio);
window.addEventListener('touchend', unlockAudio);
window.addEventListener('keydown', unlockAudio);

function handleEvents() {
  for (const e of race.takeEvents()) {
    switch (e.type) {
      case 'go': sfx.play('go'); haptics.play('go'); break;
      case 'hop': sfx.play('hop'); haptics.play('hop'); break;
      case 'tier': sfx.play('tier', e.tier); haptics.play('tier'); break;
      case 'boost': sfx.play('boost'); haptics.play('boost'); break;
      case 'wall': sfx.play('wall'); haptics.play('wall'); break;
      case 'bump': sfx.play('bump'); haptics.play('bump'); break;
      case 'player-finish': lapTimes.push(race.time - lapTimes.reduce((x, y) => x + y, 0)); sfx.play('finish'); haptics.play('finish'); break;
      case 'item-roll': rollSound = 0; break;
      case 'item-get': sfx.play('get'); haptics.play('get'); toast(ITEM_LABEL[e.item].toUpperCase()); break;
      case 'item-use':
        if (e.item === 'honk') { sfx.play('horn', ROSTER.findIndex((r) => r.id === pick)); sfx.play('honk'); haptics.play('honk'); }
        else if (e.item === 'outage') { sfx.play('outage'); haptics.play('golden'); toast('LIGHTS OUT UP AHEAD!'); }
        else if (e.item === 'golden') { sfx.play('golden'); haptics.play('golden'); toast('GOLDEN HIPPO!'); }
        else if (e.item === 'boost' || e.item === 'boost3') { sfx.play('boost'); haptics.play('boost'); }
        else if (e.item === 'pothole' || e.item === 'barrels') { sfx.play('drop'); haptics.play('drop'); }
        else { sfx.play('throw'); haptics.play('throw'); }
        break;
      case 'coin': sfx.play('coin'); haptics.play('coin'); break;
      case 'pad': sfx.play('pad'); haptics.play('pad'); break;
      case 'hit': sfx.play(e.kind === 'flat' ? 'flat' : 'hit'); haptics.play(e.kind === 'flat' ? 'flat' : 'hit'); toast(e.kind === 'flat' ? 'FLATTENED!' : 'SPUN OUT!'); break;
      case 'blocked': sfx.play('blocked'); haptics.play('blocked'); break;
      case 'honked': sfx.play('bump'); haptics.play('bump'); break;
      case 'cone': sfx.play('cone'); haptics.play('cone'); break;
      case 'launch':
        if (e.kind === 'stall') { sfx.play('stall'); haptics.play('wall'); toast('TOO EARLY!'); }
        else { sfx.play('launch', e.kind); haptics.play('boost'); toast(e.kind === 'perfect' ? 'PERFECT START!' : 'GOOD START!'); }
        break;
      case 'takeoff': sfx.play('takeoff'); break;
      case 'trick': sfx.play('trick'); haptics.play('tier'); break;
      case 'land': sfx.play('land', e.airT); haptics.play(e.trick ? 'boost' : 'bump'); break;
      case 'rescue': sfx.play('get'); toast('BACK ON THE ROAD'); break;
      case 'lap':
        lapTimes.push(race.time - lapTimes.reduce((x, y) => x + y, 0));
        sfx.play(e.last ? 'lastlap' : 'lap');
        haptics.play('tier');
        toast(e.last ? 'FINAL LAP!' : `LAP ${e.lap}`);
        if (e.last) sfx.setSong(songFor(mode === 'boss' ? 'boss' : track.def.id), true);
        break;
      case 'chain': toast(`CHAIN x${e.n}`); sfx.play('tier', Math.min(3, e.n - 1)); break;
      case 'slipstream': toast('SLIPSTREAM!'); sfx.play('boost'); haptics.play('boost'); break;
      case 'crash': sfx.play('wall'); haptics.play('wall'); break;
      case 'stomp': sfx.play('stomp', e.near); if (e.near > 0.6) haptics.play('wall'); shake = Math.max(shake, e.near * 0.8); break;
      case 'ufo': sfx.play('ufo'); haptics.play('golden'); toast(e.back ? 'BEAMED BACKWARD!' : 'BEAMED UP!'); break;
      case 'outage': sfx.play('outage'); haptics.play('hit'); toast('POWER OUTAGE!'); break;
      case 'incoming': sfx.play('incoming'); toast(`${ITEM_LABEL[e.item].toUpperCase()} INCOMING!`); break;
      case 'scratch': sfx.play(e.prize === 'nothing' ? 'blocked' : 'golden'); toast({ coins: 'SCRATCH-OFF: 5 COINS!', boost: 'SCRATCH-OFF: BIG BOOST!', golden: 'JACKPOT! GOLDEN HIPPO!', nothing: 'NOT A WINNER' }[e.prize]); break;
      case 'fill': sfx.play('get'); haptics.play('tier'); toast(`POTHOLE FILLED ${e.n}/${e.of}`); save.data.holes[track.def.id] = race.potholes.flags; save.write(); break;
      case 'nice-hit': sfx.play('nicehit'); haptics.play('nicehit'); toast('NICE HIT!'); break;
      default: break;
    }
  }
  const c = race.countdownText;
  if (c !== lastCount) {
    if (/^\d$/.test(c)) { sfx.play('beep'); haptics.play('tick'); }
    lastCount = c;
  }
}

// Speed lines at the screen edges when going fast or boosting.
const fx = $('fx');
const fctx = fx.getContext('2d');
const fxLines = Array.from({ length: 24 }, (_, i) => ({ a: (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.18, p: Math.random(), s: 0.6 + Math.random() * 0.8 }));
function drawFx(dt) {
  fctx.clearRect(0, 0, fx.width, fx.height);
  if (state !== 'race' || resultsShown) return;
  const p = race.player;
  const frac = Math.abs(p.spd) / (race.S * 36);
  const inten = Math.min(1, Math.max(0, (frac - 0.7) / 0.3)) * 0.5 + (p.boostT > 0 ? 0.5 : 0);
  if (inten < 0.03) return;
  const cx = fx.width / 2;
  const cy = fx.height * 0.47;
  const R = Math.hypot(fx.width, fx.height) / 2;
  fctx.lineCap = 'round';
  for (const l of fxLines) {
    l.p = (l.p + dt * (1.1 + inten * 2.4) * l.s) % 1;
    const r0 = (0.55 + l.p * 0.5) * R;
    const r1 = r0 + (0.06 + inten * 0.22) * R;
    fctx.strokeStyle = `rgba(255,255,255,${(0.1 + inten * 0.4) * (1 - l.p * 0.5)})`;
    fctx.lineWidth = 1.5;
    fctx.beginPath();
    fctx.moveTo(cx + Math.cos(l.a) * r0, cy + Math.sin(l.a) * r0 * 0.85);
    fctx.lineTo(cx + Math.cos(l.a) * r1, cy + Math.sin(l.a) * r1 * 0.85);
    fctx.stroke();
  }
}

// ---------- HUD ----------

let mapBase = null;
const mapCv = $('hud-map');
const mctx = mapCv.getContext('2d');
let mapScale = 1;
const PAD = 10;

function prepMap() {
  const b = track.bounds;
  mapScale = Math.min((mapCv.width - PAD * 2) / (b.maxX - b.minX), (mapCv.height - PAD * 2) / (b.maxZ - b.minZ));
  mapBase = document.createElement('canvas');
  mapBase.width = mapCv.width;
  mapBase.height = mapCv.height;
  const c = mapBase.getContext('2d');
  const pts = track.mapPoints(6);
  const tx = (x) => PAD + (x - b.minX) * mapScale;
  const tz = (z) => PAD + (z - b.minZ) * mapScale;
  c.lineJoin = 'round';
  c.lineCap = 'round';
  for (const [w, col] of [[9, '#3d1a63'], [5, '#ffffff']]) {
    c.lineWidth = w;
    c.strokeStyle = col;
    c.beginPath();
    pts.forEach(([x, z], i) => (i ? c.lineTo(tx(x), tz(z)) : c.moveTo(tx(x), tz(z))));
    c.closePath();
    c.stroke();
  }
  for (const [w, col] of [[6, '#3d1a63'], [3, '#ffd23f']]) {
    c.lineWidth = w;
    c.strokeStyle = col;
    for (const line of track.branchPoints(5)) {
      c.beginPath();
      line.forEach(([x, z], i) => (i ? c.lineTo(tx(x), tz(z)) : c.moveTo(tx(x), tz(z))));
      c.stroke();
    }
  }
  c.fillStyle = '#111';
  c.fillRect(tx(track.px[0]) - 4, tz(track.pz[0]) - 1.5, 8, 3);
}

function drawMap() {
  mctx.clearRect(0, 0, mapCv.width, mapCv.height);
  mctx.drawImage(mapBase, 0, 0);
  const b = track.bounds;
  const tx = (x) => PAD + (x - b.minX) * mapScale;
  const tz = (z) => PAD + (z - b.minZ) * mapScale;
  for (const k of race.karts) {
    if (k.isPlayer) continue;
    mctx.fillStyle = k.entry.color;
    mctx.strokeStyle = '#1b1030';
    mctx.lineWidth = 1.5;
    mctx.beginPath();
    mctx.arc(tx(k.x), tz(k.z), 3.6, 0, 6.3);
    mctx.fill();
    mctx.stroke();
  }
  if (race.potholes?.live) {
    mctx.fillStyle = '#ff9f1c';
    for (const h of race.potholes.list) if (!h.filled) { mctx.beginPath(); mctx.arc(tx(h.x), tz(h.z), 2.6, 0, 6.3); mctx.fill(); }
  }
  if (race.ghost) { mctx.fillStyle = 'rgba(190,230,255,0.9)'; mctx.beginPath(); mctx.arc(tx(race.ghost.kart.x), tz(race.ghost.kart.z), 4, 0, 6.3); mctx.fill(); }
  const p = race.player;
  mctx.fillStyle = '#ffd23f';
  mctx.strokeStyle = '#1b1030';
  mctx.lineWidth = 2;
  mctx.beginPath();
  mctx.arc(tx(p.x), tz(p.z), 5.5, 0, 6.3);
  mctx.fill();
  mctx.stroke();
}

const itemSlots = [];
let lastIcon = '';
let lastItemCount = -1;
let toastT = 0;
let shake = 0;
function toast(text, hold = 1.3) {
  const el = $('hud-toast');
  el.textContent = text;
  el.classList.add('on');
  toastT = hold;
}
function updateItemUi(dt) {
  if (toastT > 0) {
    toastT -= dt;
    if (toastT <= 0) $('hud-toast').classList.remove('on');
  }
  const p = race.player;
  const icon = race.items ? race.items.slotIcon(p) : null;
  const cnt = icon && p.itemRollT <= 0 && p.itemCount > 1 ? p.itemCount : 0;
  // Rolling clicks.
  if (p.itemRollT > 0) {
    rollSound += dt;
    if (rollSound > 0.085) { rollSound = 0; sfx.play('roll', Math.floor(Math.random() * 4)); haptics.play('roll'); }
  }
  const key = `${icon}|${cnt}`;
  if (key !== lastIcon) {
    lastIcon = key;
    if (!itemSlots.length) {
      const tc = input.itemCanvas;
      if (tc) itemSlots.push({ canvas: tc, count: input.itemCount, btn: tc.parentElement });
      const hc = document.querySelector('#hud-item canvas');
      itemSlots.push({ canvas: hc, count: document.querySelector('#hud-item span'), btn: $('hud-item') });
      if (!tc) $('hud-item').classList.add('show');
    }
    for (const s of itemSlots) {
      const ctx = s.canvas.getContext('2d');
      if (icon) drawItemIcon(ctx, icon, 96);
      else ctx.clearRect(0, 0, 96, 96);
      s.count.textContent = cnt ? `x${cnt}` : '';
      s.btn.classList.toggle('has', !!icon && p.itemRollT <= 0);
      s.btn.classList.toggle('pulse', !!icon && p.itemRollT <= 0);
    }
  }
}

const hudEls = { lap: $('hud-lap'), place: $('hud-place'), speed: $('hud-speed'), count: $('hud-count'), wrong: $('hud-wrong'), coins: $('hud-coins'), time: $('hud-time'), tip: $('hud-tip') };
const last = {};
function setText(key, text, html = false) {
  if (last[key] === text) return;
  last[key] = text;
  if (html) hudEls[key].innerHTML = text;
  else hudEls[key].textContent = text;
}

function updateHud() {
  const p = race.player;
  setText('lap', `LAP ${race.lap}/${race.laps}`);
  const place = race.placeOf(p);
  setText('place', `${place}<small>${ordinal(place).replace(/\d+/, '')}</small>`, true);
  setText('speed', `${p.kmh} KM/H`);
  setText('coins', race.potholes?.live ? `FILLED ${race.potholes.count}/8` : `COINS ${p.coins}/10`);
  setText('time', fmtTime(p.finished ? p.finishTime : race.time));
  setText('count', race.countdownText);
  setText('tip', race.phase === 'countdown' ? (race.countT > 1.2 ? 'WAIT FOR THE 1...' : 'HOLD GAS!') : '');
  const w = race.wrongWay ? 'block' : 'none';
  if (last.wrongDisp !== w) {
    last.wrongDisp = w;
    hudEls.wrong.style.display = w;
  }
  drawMap();
}

// Crossing bells, and the campus bell on the last lap.
let bellT = 0;
function ringBells(dt) {
  bellT -= dt;
  if (bellT > 0 || race.phase === 'countdown') return;
  if (race.movers?.bell) { sfx.play('crossing'); bellT = 0.42; } else if (track.def.lastLapBell && race.lap === race.laps && race.phase === 'racing') { sfx.play('bell'); bellT = 2.2; } else bellT = 0.1;
}

// ---------- loop ----------

let prev = 0;
function tick(dt) {
  if (state === 'race') {
    acc += dt;
    ringBells(dt);
    let n = 0;
    while (acc >= STEP && n < 6) {
      race.update(STEP);
      handleEvents();
      acc -= STEP;
      n++;
    }
    if (n === 6) acc = 0;
    race.updateVisuals(dt);
    if (shake > 0.01) { race.camera.position.y += (Math.random() - 0.5) * shake; race.camera.position.x += (Math.random() - 0.5) * shake; shake *= Math.exp(-7 * dt); }
    updateHud();
    updateItemUi(dt);
    sfx.update(race.player, race.S, true);
    drawFx(dt);
    if (race.phase === 'finished' && !resultsShown && race.time - race.finishedAt > 2.8) showResults();
  } else if (state === 'menu') {
    menuT += dt;
    race.attractCamera(menuT, 30, 9, dt);
    sfx.update(null, 1, false);
    drawFx(dt);
  } else if (state === 'paused') {
    // frozen frame
  } else if (state === 'loading') {
    return;
  }
  if (race) race.render();
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (now - prev) / 1000));
  prev = now;
  tick(dt);
}

// ---------- boot ----------

async function boot() {
  show('loading');
  await new Promise((r) => setTimeout(r, 40));
  try {
    renderer = new LowResRenderer({ canvas: $('game'), internalHeight: 240 });
  } catch (e) {
    document.querySelector('.loading-text').textContent = 'This browser could not start WebGL.';
    return;
  }
  input = new Input({ root: document.body });
  input.showTouch(false);
  const baker = new SpriteBaker();
  for (const r of ROSTER) atlases.set(r.id, baker.bake(r.build));
  for (const b of Object.values(BOSSES)) bossAtlases.set(b.id, baker.bake(b.build));
  baker.dispose();
  buildSelect();
  buildSettings();
  $('version').textContent = `VERSION ${VERSION}`;

  const auto = params.get('auto');
  if (auto && racer(auto)) pick = auto;
  if (SPEEDS[params.get('speed')]) speed = params.get('speed');
  if (params.get('mirror')) flipped = params.get('mirror') !== '0';
  const wanted = params.get('track');
  if (wanted && allTracks().some((t) => t.id === wanted)) trackPick = wanted;
  useTrack(trackPick);
  makeRace(pick, true);
  state = 'menu';
  if (auto) startRace();
  else if (params.get('go') === 'tracks') { buildTracks(); show('tracks'); }
  else show('title');

  const go = (id, fn) => $(id).addEventListener('click', fn);
  const toModes = () => { buildModes(); show('modes'); };
  go('btn-start', toModes);
  for (const b of document.querySelectorAll('.to-modes')) b.addEventListener('click', toModes);
  for (const b of document.querySelectorAll('.to-select')) b.addEventListener('click', () => { buildSelect(); show('select'); });
  go('btn-race', chooseWhere);
  go('btn-go', () => begin());
  go('btn-pause', () => setPaused(true));
  go('btn-resume', () => setPaused(false));
  go('btn-restart', () => { setPaused(false); startRace(); });
  go('btn-quit', () => toMenu('modes'));
  go('btn-podium-boss', () => { const cup = run.cup; mode = 'boss'; begin(cup); });
  go('btn-podium-menu', () => toMenu('modes'));
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' || e.code === 'KeyP') setPaused(state === 'race');
    if (e.code === 'Enter' && screens.title.classList.contains('show')) { buildModes(); show('modes'); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'race') setPaused(true);
  });

  // Test and tuning hooks. ?manual=1 stops the animation loop so tests can step it.
  window.__mk = {
    get race() { return race; },
    get state() { return state; },
    get sfx() { return sfx; },
    get haptics() { return haptics; },
    startRace,
    begin,
    save,
    get run() { return run; },
    get trackDef() { return trackDef; },
    mode: (m) => { mode = m; },
    speed: (v) => { speed = v; },
    mirror: (v) => { flipped = v; },
    cups: CUPS,
    showResults,
    showPodium,
    show,
    handleEvents,
    pick: (id) => setPick(id),
    track: (id) => { trackPick = id; },
    advance(seconds, withRender = true) {
      const steps = Math.round(seconds / STEP);
      for (let i = 0; i < steps; i++) {
        if (state === 'race') {
          race.update(STEP);
          handleEvents();
          race.updateVisuals(STEP);
        } else {
          menuT += STEP;
        }
      }
      if (state === 'race') updateHud();
      else if (state === 'menu') race.attractCamera(menuT);
      if (withRender) race.render();
    },
  };
  if (params.get('manual')) {
    race.render();
  } else {
    requestAnimationFrame((t) => {
      prev = t;
      frame(t);
    });
  }
}

boot();
