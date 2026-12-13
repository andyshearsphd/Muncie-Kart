// Muncie Kart: screens, HUD and the main loop. The racing itself lives in the engine.
import { LowResRenderer, Input, Race, SpriteBaker, Track, STEP } from '../engine/src/index.js';
import { ROSTER, CLASS_INFO } from './roster.js';
import { MCCULLOCH } from './tracks/mcculloch.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

const screens = { loading: $('loading'), title: $('title'), select: $('select'), pause: $('pause'), results: $('results') };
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

let renderer;
let input;
let track;
const atlases = new Map();
let race = null;
let state = 'loading'; // loading, menu, race, paused
let pick = ROSTER[0].id;
let menuT = 0;
let acc = 0;
let resultsShown = false;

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
  race = new Race({ renderer, track, entries, input });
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

function toMenu(screen) {
  state = 'menu';
  hud.classList.remove('show');
  input.showTouch(false);
  makeRace(pick);
  show(screen);
}

function startRace() {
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
    show('pause');
  } else if (!on && state === 'paused') {
    state = 'race';
    input.showTouch(true);
    show(null);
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

const hudEls = { lap: $('hud-lap'), place: $('hud-place'), speed: $('hud-speed'), count: $('hud-count'), wrong: $('hud-wrong') };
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
  setText('count', race.countdownText);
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
      race.takeEvents();
      acc -= STEP;
      n++;
    }
    if (n === 6) acc = 0;
    race.updateVisuals(dt);
    updateHud();
    if (race.phase === 'finished' && !resultsShown && race.time - race.finishedAt > 2.8) showResults();
  } else if (state === 'menu') {
    menuT += dt;
    race.attractCamera(menuT);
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
  track = new Track(MCCULLOCH);
  const baker = new SpriteBaker();
  for (const r of ROSTER) atlases.set(r.id, baker.bake(r.build));
  baker.dispose();
  buildSelect();
  prepMap();

  const auto = params.get('auto');
  if (auto && ROSTER.some((r) => r.id === auto)) pick = auto;
  makeRace(pick);
  state = 'menu';
  if (auto) startRace();
  else show('title');

  $('btn-start').addEventListener('click', () => show('select'));
  $('btn-race').addEventListener('click', startRace);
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
    startRace,
    pick: (id) => setPick(id),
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
