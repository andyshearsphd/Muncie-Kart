// Track Builder page: open a map file, preview the lap, let the robots test it, then drive it.
import { readGeoFile } from '../engine/src/geofile.js';
import { importTrack } from '../engine/src/import.js';
import { checkTrack } from '../engine/src/check.js';
import { TrackData } from '../engine/src/trackdata.js';
import { SURFACES } from '../engine/src/surfaces.js';
import { saveMyTrack } from './tracks/index.js';

const $ = (id) => document.getElementById(id);
let geo = null;
let built = null;
let timer = 0;

const feet = (u) => Math.round(u / 0.3048);
const li = (text) => { const e = document.createElement('li'); e.textContent = text; return e; };
const para = (text, cls) => { const e = document.createElement('p'); e.textContent = text; if (cls) e.className = cls; return e; };

// A track file saved from this page opens straight back up, for moving a track to your phone.
function openSaved(bytes) {
  if (bytes[0] !== 0x7b) return false;
  let def = null;
  try { def = JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { return false; }
  if (!def || !Array.isArray(def.points) || def.points.length < 4) return false;
  geo = null;
  built = { def, report: { notes: [], ignored: [], raw: [], meters: 0 } };
  $('tune').hidden = true;
  $('work').hidden = false;
  test();
  $('work').scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

async function openFile(file) {
  $('error').textContent = '';
  try {
    if (file.size > 25e6) throw new Error('That file is over 25 MB. Save just the folder with your lap in it.');
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (openSaved(bytes)) return;
    geo = await readGeoFile(bytes, file.name);
    $('tune').hidden = false;
    $('name').value = '';
    $('reverse').checked = false;
    build();
    if (!built) return;
    $('name').value = built.def.name;
    $('work').hidden = false;
    $('work').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    geo = null;
    built = null;
    $('work').hidden = true;
    $('error').textContent = e.message;
  }
}

function build() {
  if (!geo) return;
  built = importTrack(geo, {
    lap: Number($('lap').value),
    width: Number($('width').value),
    reverse: $('reverse').checked,
    name: $('name').value.trim() || undefined,
  });
  $('lap-out').textContent = `${Number($('lap').value).toLocaleString('en-US')} units`;
  $('width-out').textContent = `${feet(Number($('width').value))} feet`;
  draw([]);
  $('report').replaceChildren(para('Robot karts are testing it...'));
  $('drive').disabled = true;
  clearTimeout(timer);
  timer = setTimeout(test, 60);
}

function test() {
  const r = checkTrack(built.def);
  draw(r.problems);
  const out = [];
  if (r.ok) out.push(para(`Ready to race. About ${Math.round(r.race.lapTime)} seconds a lap.`, 'good'));
  else {
    out.push(para('This will need a fix to race well:', 'bad'));
    const ul = document.createElement('ul');
    for (const p of r.problems) ul.append(li(p.text));
    out.push(ul);
  }
  const miles = built.report.meters / 1609.34;
  if (miles) out.push(para(`On the map your lap is ${miles < 0.2 ? `${feet(built.report.meters).toLocaleString('en-US')} feet` : `${miles.toFixed(2)} miles`}.`));
  if (built.report.notes.length || r.measure.notes.length) {
    const ul = document.createElement('ul');
    for (const n of [...built.report.notes, ...r.measure.notes]) ul.append(li(n));
    out.push(ul);
  }
  if (built.report.ignored.length) {
    out.push(para('Skipped:'));
    const ul = document.createElement('ul');
    for (const n of built.report.ignored) ul.append(li(n));
    out.push(ul);
  }
  $('report').replaceChildren(...out);
  $('drive').disabled = r.race.finished === 0;
}

function draw(problems) {
  const cv = $('map');
  const c = cv.getContext('2d');
  const t = new TrackData(built.def);
  const b = t.bounds;
  const pad = 90;
  const s = Math.min((cv.width - pad * 2) / (b.maxX - b.minX), (cv.height - pad * 2) / (b.maxZ - b.minZ));
  const X = (x) => cv.width / 2 + (x - (b.minX + b.maxX) / 2) * s;
  const Z = (z) => cv.height / 2 + (z - (b.minZ + b.maxZ) / 2) * s;
  c.fillStyle = '#8fdc7c';
  c.fillRect(0, 0, cv.width, cv.height);
  c.lineJoin = c.lineCap = 'round';
  const seg = (i, w, col) => {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(X(t.px[i]), Z(t.pz[i]));
    c.lineTo(X(t.px[(i + 3) % t.N]), Z(t.pz[(i + 3) % t.N]));
    c.stroke();
  };
  for (const [grow, col] of [[4, '#3d1a63'], [0, null]]) {
    for (const B of t.branches) {
      c.strokeStyle = col || SURFACES[B.surf[Math.floor(B.N / 2)]].base;
      c.lineWidth = (B.halfW * 2 + grow) * s;
      c.beginPath();
      for (let i = 0; i < B.N; i += 2) c.lineTo(X(B.px[i]), Z(B.pz[i]));
      c.stroke();
    }
  }
  for (let i = 0; i < t.N; i += 2) seg(i, (t.hw[i] * 2 + 5) * s, '#3d1a63');
  for (let i = 0; i < t.N; i += 2) {
    // Higher road is lighter.
    const base = SURFACES[t.surf[i]].base;
    seg(i, t.hw[i] * 2 * s, t.onRamp[i] ? '#ffd23f' : base);
    const h = (t.base[i] - b.minY) / 60;
    if (h > 0.02) seg(i, t.hw[i] * 2 * s, `rgba(255,255,255,${Math.min(0.55, h * 0.6)})`);
  }
  // What was drawn.
  c.setLineDash([10, 12]);
  c.strokeStyle = 'rgba(27,16,48,0.75)';
  c.lineWidth = 3;
  c.beginPath();
  for (const p of built.report.raw) c.lineTo(X(p[0]), Z(p[1]));
  c.closePath();
  c.stroke();
  c.setLineDash([]);
  // Start line and direction.
  c.save();
  c.translate(X(t.px[0]), Z(t.pz[0]));
  c.rotate(Math.atan2(t.tz[0], t.tx[0]));
  c.fillStyle = '#e63946';
  c.fillRect(-4, -t.hw[0] * s - 6, 8, t.hw[0] * 2 * s + 12);
  c.translate(34, 0);
  c.beginPath();
  c.moveTo(0, -16);
  c.lineTo(26, 0);
  c.lineTo(0, 16);
  c.closePath();
  c.strokeStyle = '#fff';
  c.lineWidth = 6;
  c.stroke();
  c.fill();
  c.restore();
  // Labels for the pins that did something.
  c.font = 'bold 21px system-ui, sans-serif';
  c.textAlign = 'center';
  const tag = (f, lat, text, col = '#1b1030') => {
    const p = t.at(f, lat);
    c.lineWidth = 6;
    c.strokeStyle = '#ffffff';
    c.strokeText(text, X(p.x), Z(p.z) + 7);
    c.fillStyle = col;
    c.fillText(text, X(p.x), Z(p.z) + 7);
  };
  const d = built.def;
  const out = (f) => t.hw[t.at(f).i] + 16 / s;
  for (const r of d.ramps || []) tag(r.at, out(r.at), 'jump');
  for (const [f, y] of d.heights || []) if (y > 2) tag(f, -out(f), `${feet(y)} ft`);
  for (const [f, n] of d.surfaces || []) tag(f, out(f), n);
  for (const m of d.landmarks || []) tag(m.f, m.lat, m.name, '#8e44ad');
  for (const p of problems) {
    for (const f of [p.f, p.f2]) {
      if (f === undefined) continue;
      const q = t.at(f, 0);
      c.strokeStyle = '#e63946';
      c.lineWidth = 7;
      c.beginPath();
      c.arc(X(q.x), Z(q.z), 34, 0, 7);
      c.stroke();
    }
  }
}

$('file').addEventListener('change', (e) => { if (e.target.files[0]) openFile(e.target.files[0]); e.target.value = ''; });
for (const id of ['lap', 'width', 'reverse']) $(id).addEventListener('input', build);
$('name').addEventListener('change', build);
const drop = $('drop');
for (const n of ['dragover', 'dragenter']) document.addEventListener(n, (e) => { e.preventDefault(); drop.classList.add('over'); });
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) drop.classList.remove('over'); });
document.addEventListener('drop', (e) => {
  e.preventDefault();
  drop.classList.remove('over');
  if (e.dataTransfer.files[0]) openFile(e.dataTransfer.files[0]);
});
$('drive').addEventListener('click', () => {
  if (saveMyTrack(built.def)) location.href = 'index.html?track=mine&go=tracks';
  else $('error').textContent = 'This browser would not store the track. Turn off private browsing and try again.';
});
$('save').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(built.def, null, 1)], { type: 'application/json' }));
  a.download = `${built.def.id}.track.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
});
window.__builder = { openFile, get built() { return built; } };
