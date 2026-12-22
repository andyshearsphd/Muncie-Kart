// Muncie Kart: screens, HUD and the main loop. The racing itself lives in the engine.
import { LowResRenderer, Input, Race, SpriteBaker, Track, Sfx, Haptics, STEP, drawItemIcon, ITEM_LABEL, TrackData, SURFACES } from '../engine/src/index.js';
import { ROSTER, CLASS_INFO } from './roster.js';
import { TRACKS, loadMyTrack } from './tracks/index.js';
import { VERSION } from './version.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

const screens = { loading: $('loading'), title: $('title'), select: $('select'), tracks: $('tracks'), pause: $('pause'), results: $('results') };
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

// Speed tuning for this game: karts run 1.4x the engine's base speed.
const SPEED_SCALE = 1.4;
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
let race = null;
let state = 'loading'; // loading, menu, race, paused
let pick = ROSTER[0].id;
let trackPick = TRACKS[0].id;
let menuT = 0;
let acc = 0;
let resultsShown = false;
let lastCount = '';
let rollSound = -1;

const allTracks = () => {
  const mine = loadMyTrack();
  return mine ? [...TRACKS, mine] : TRACKS;
};

function useTrack(id) {
  const def = allTracks().find((t) => t.id === id) || TRACKS[0];
  trackPick = def.id;
  if (track && track.def.id === def.id && def.id !== 'mine') return;
  track = new Track(def);
  prepMap();
}

function makeRace(playerId) {
  if (race) race.dispose();
  const player = ROSTER.find((r) => r.id === playerId);
  const cpus = shuffle(ROSTER.filter((r) => r.id !== playerId));
  const entries = [...cpus, player].map((r) => ({
    id: r.id,
    name: r.name,
    cls: r.cls,
    color: r.color,
    atlas: atlases.get(r.id),
    isPlayer: r.id === playerId,
  }));
  race = new Race({ renderer, track, entries, input, speedScale: SPEED_SCALE, camera: CAMERA, items: true, itemAggro: 0.5 });
  lastCount = '';
  lastIcon = '';
  resultsShown = false;
  acc = 0;
}

// ---------- screens ----------

function buildSelect() {
  const grid = $('grid');
  grid.innerHTML = '';
  for (const r of ROSTER) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.id = r.id;
    const cv = atlases.get(r.id).frameCanvas(8);
    card.appendChild(cv);
    const nm = document.createElement('div');
    nm.className = 'nm';
    nm.textContent = r.name;
    const cl = document.createElement('div');
    cl.className = 'cl';
    cl.textContent = CLASS_INFO[r.cls].label;
    card.append(nm, cl);
    card.addEventListener('click', () => setPick(r.id));
    grid.appendChild(card);
  }
  setPick(pick);
}

function setPick(id) {
  pick = id;
  for (const c of $('grid').children) c.classList.toggle('sel', c.dataset.id === id);
  const r = ROSTER.find((x) => x.id === id);
  $('pick-info').textContent = `${r.name}: ${CLASS_INFO[r.cls].label} kart, ${CLASS_INFO[r.cls].note.toLowerCase()}`;
}

// Draw a track's outline, for the menu cards.
function trackPicture(def) {
  const c = document.createElement('canvas');
  c.width = 260;
  c.height = 160;
  const x = c.getContext('2d');
  const t = new TrackData(def);
  const b = t.bounds;
  const s = Math.min(224 / (b.maxX - b.minX), 124 / (b.maxZ - b.minZ));
  const px = (i) => 130 + (t.px[i] - (b.minX + b.maxX) / 2) * s;
  const pz = (i) => 80 + (t.pz[i] - (b.minZ + b.maxZ) / 2) * s;
  x.lineJoin = x.lineCap = 'round';
  x.strokeStyle = '#3d1a63';
  x.lineWidth = 15;
  x.beginPath();
  for (let i = 0; i < t.N; i += 4) x.lineTo(px(i), pz(i));
  x.closePath();
  x.stroke();
  x.lineWidth = 9;
  for (let i = 0; i < t.N; i += 4) {
    x.strokeStyle = t.surf[i] === 'asphalt' ? '#ffffff' : SURFACES[t.surf[i]].base;
    x.beginPath();
    x.moveTo(px(i), pz(i));
    x.lineTo(px((i + 5) % t.N), pz((i + 5) % t.N));
    x.stroke();
  }
  x.save();
  x.translate(px(0), pz(0));
  x.rotate(Math.atan2(t.tz[0], t.tx[0]));
  x.fillStyle = '#e63946';
  x.fillRect(-3, -10, 6, 20);
  x.restore();
  return c;
}

function buildTracks() {
  const grid = $('track-grid');
  grid.innerHTML = '';
  for (const def of allTracks()) {
    const card = document.createElement('div');
    card.className = 'tcard';
    card.dataset.id = def.id;
    const nm = document.createElement('div');
    nm.className = 'nm';
    nm.textContent = def.short || def.name;
    const bl = document.createElement('div');
    bl.className = 'bl';
    bl.textContent = def.blurb || '';
    card.append(trackPicture(def), nm, bl);
    card.addEventListener('click', () => pickTrack(def.id));
    grid.appendChild(card);
  }
  pickTrack(trackPick, false);
}

function pickTrack(id, redraw = true) {
  const changed = id !== trackPick;
  trackPick = id;
  for (const c of $('track-grid').children) c.classList.toggle('sel', c.dataset.id === id);
  // Show the chosen track behind the menu.
  if (redraw && changed) {
    useTrack(id);
    makeRace(pick);
  }
}

function toMenu(screen) {
  sfx.resume();
  state = 'menu';
  hud.classList.remove('show');
  input.showTouch(false);
  useTrack(trackPick);
  makeRace(pick);
  if (screen === 'tracks') buildTracks();
  show(screen);
}

function startRace() {
  useTrack(trackPick);
  makeRace(pick);
  state = 'race';
  show(null);
  hud.classList.add('show');
  input.showTouch(true);
}

function showResults() {
  resultsShown = true;
  const res = race.results();
  const me = res.find((r) => r.isPlayer);
  $('res-title').textContent = me.place === 1 ? 'YOU WIN!' : `YOU FINISHED ${ordinal(me.place).toUpperCase()}`;
  const list = $('res-list');
  list.innerHTML = '';
  for (const r of res) {
    const li = document.createElement('li');
    if (r.isPlayer) li.className = 'me';
    li.innerHTML = `<span>${ordinal(r.place)}  ${r.name}</span><span>${r.time != null ? fmtTime(r.time) : 'still racing'}</span>`;
    list.appendChild(li);
  }
  input.showTouch(false);
  show('results');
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
      case 'player-finish': sfx.play('finish'); haptics.play('finish'); break;
      case 'item-roll': rollSound = 0; break;
      case 'item-get': sfx.play('get'); haptics.play('get'); toast(ITEM_LABEL[e.item].toUpperCase()); break;
      case 'item-use':
        if (e.item === 'honk') { sfx.play('honk'); haptics.play('honk'); }
        else if (e.item === 'golden') { sfx.play('golden'); haptics.play('golden'); toast('GOLDEN HIPPO!'); }
        else if (e.item === 'boost' || e.item === 'boost3') { sfx.play('boost'); haptics.play('boost'); }
        else if (e.item === 'pothole') { sfx.play('drop'); haptics.play('drop'); }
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
  if (state !== 'race') return;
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
function toast(text) {
  const el = $('hud-toast');
  el.textContent = text;
  el.classList.add('on');
  toastT = 1.3;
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

const hudEls = { lap: $('hud-lap'), place: $('hud-place'), speed: $('hud-speed'), count: $('hud-count'), wrong: $('hud-wrong'), coins: $('hud-coins'), tip: $('hud-tip') };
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
  setText('coins', `COINS ${p.coins}/10`);
  setText('count', race.countdownText);
  setText('tip', race.phase === 'countdown' ? (race.countT > 1.2 ? 'WAIT FOR THE 1...' : 'HOLD GAS!') : '');
  const w = race.wrongWay ? 'block' : 'none';
  if (last.wrongDisp !== w) {
    last.wrongDisp = w;
    hudEls.wrong.style.display = w;
  }
  drawMap();
}

// ---------- loop ----------

let prev = 0;
function tick(dt) {
  if (state === 'race') {
    acc += dt;
    let n = 0;
    while (acc >= STEP && n < 6) {
      race.update(STEP);
      handleEvents();
      acc -= STEP;
      n++;
    }
    if (n === 6) acc = 0;
    race.updateVisuals(dt);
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
  baker.dispose();
  buildSelect();
  buildSettings();
  $('version').textContent = `VERSION ${VERSION}`;

  const auto = params.get('auto');
  if (auto && ROSTER.some((r) => r.id === auto)) pick = auto;
  const wanted = params.get('track');
  if (wanted && allTracks().some((t) => t.id === wanted)) trackPick = wanted;
  useTrack(trackPick);
  makeRace(pick);
  state = 'menu';
  if (auto) startRace();
  else if (params.get('go') === 'tracks') { buildTracks(); show('tracks'); }
  else show('title');

  $('btn-start').addEventListener('click', () => show('select'));
  $('btn-race').addEventListener('click', () => { buildTracks(); show('tracks'); });
  $('btn-go').addEventListener('click', startRace);
  $('btn-back').addEventListener('click', () => show('select'));
  $('btn-track').addEventListener('click', () => toMenu('tracks'));
  $('btn-pause').addEventListener('click', () => setPaused(true));
  $('btn-resume').addEventListener('click', () => setPaused(false));
  $('btn-quit').addEventListener('click', () => toMenu('select'));
  $('btn-again').addEventListener('click', startRace);
  $('btn-change').addEventListener('click', () => toMenu('select'));
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' || e.code === 'KeyP') setPaused(state === 'race');
    if (e.code === 'Enter' && screens.title.classList.contains('show')) show('select');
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
    pick: (id) => setPick(id),
    track: (id) => pickTrack(id),
    advance(seconds, withRender = true) {
      const steps = Math.round(seconds / STEP);
      for (let i = 0; i < steps; i++) {
        if (state === 'race') {
          race.update(STEP);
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
