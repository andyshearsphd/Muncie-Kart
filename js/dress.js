// Track dressing from data, so a new track is mostly a list. A track definition can have:
//   props: [[name, f, off, { turn, scale, lift, laps, ...options }], ...]
//        off is the distance beyond the wall: + is right, - is left. Use { lat } for an exact spot.
//        Everything faces the road unless turn says otherwise. turn: 0 faces oncoming karts.
//   rows:  [{ p, from, to, every, side, off, turn, scale, laps, opts: [{...}, ...] }]
//        the same prop again and again. side: 1, -1 or 0 for both
//   crops: [{ kind, from, to, side, rows, gap, off }]        corn, hedges and so on
import { PROPS, clearLabels } from './props.js';
import './town.js';

const CROPS = {
  corn: { w: 6.4, h: 8.2, draw(c) {
    for (let k = 0; k < 7; k++) {
      const x = 5 + k * 9;
      c.strokeStyle = k % 2 ? '#7a9a3a' : '#a8a044';
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(x, 64); c.lineTo(x + (k % 3) - 1, 6); c.stroke();
      for (let y = 14; y < 60; y += 11) { c.strokeStyle = (y + k) % 2 ? '#8fae42' : '#c2b552'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 4); c.quadraticCurveTo(x + (y % 2 ? 7 : -7), y - 6, x + (y % 2 ? 10 : -10), y + 5); c.stroke(); }
      c.fillStyle = '#ffd23f'; c.fillRect(x + 1, 28 + (k % 3) * 4, 4, 9);
      c.fillStyle = '#d9b45a'; c.fillRect(x - 2, 2, 4, 7);
    }
  } },
  hedge: { w: 5, h: 3.4, draw(c) { c.fillStyle = '#2f8a44'; c.beginPath(); c.roundRect(0, 6, 64, 58, 10); c.fill(); for (let k = 0; k < 70; k++) { c.fillStyle = k % 3 ? '#3fae58' : '#25703a'; c.beginPath(); c.arc((k * 23) % 64, 10 + ((k * 37) % 52), 4, 0, 7); c.fill(); } } },
  reeds: { w: 4, h: 3.6, draw(c) { for (let k = 0; k < 11; k++) { c.strokeStyle = k % 2 ? '#6fa04a' : '#94b85a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(3 + k * 6, 64); c.lineTo(5 + k * 5.6 + (k % 3) * 2, 12 + (k % 4) * 5); c.stroke(); if (k % 3 === 0) { c.fillStyle = '#7a4b24'; c.fillRect(3 + k * 5.6, 8, 5, 14); } } } },
  flowers: { w: 4, h: 1.8, draw(c) { c.fillStyle = '#4b9a3a'; c.fillRect(0, 34, 64, 30); for (let k = 0; k < 26; k++) { c.fillStyle = ['#ff4fa3', '#ffd23f', '#ffffff', '#b66cff', '#ff7a1a'][k % 5]; c.beginPath(); c.arc((k * 19) % 62 + 2, 10 + ((k * 29) % 40), 5, 0, 7); c.fill(); } } },
};

function plantCrops(T, group, track, list) {
  for (const C of list) {
    const kind = CROPS[C.kind];
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    kind.draw(cv.getContext('2d'));
    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = T.LinearFilter;
    const mat = new T.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: T.DoubleSide });
    const w = kind.w;
    const h = kind.h;
    const geo = new T.PlaneGeometry(w, h);
    geo.translate(0, h / 2, 0);
    const road = C.b === undefined ? track : track.branches[C.b];
    const step = (C.gap ?? w * 0.86) / road.length;
    const spots = [];
    const from = C.from ?? 0;
    const to = C.to ?? 1;
    const span = to > from ? to - from : to + 1 - from;
    for (let u = 0; u < span; u += step) {
      for (const s of C.side ? [C.side] : [-1, 1]) {
        for (let r = 0; r < (C.rows ?? 3); r++) {
          const f = from + u + (r % 2) * step * 0.5;
          const i = road.at(f).i;
          const p = road.at(f, s * (road.wallAt(i) + (C.off ?? 1.6) + r * 2.6));
          if (!track.isClear(p.x, p.z, 0.6)) continue;
          spots.push([p.x, Math.min(track.terrainY(p.x, p.z), p.y + 1), p.z, p.yaw + Math.PI / 2 + ((r * 7 + spots.length) % 5 - 2) * 0.16]);
        }
      }
    }
    const mesh = new T.InstancedMesh(geo, mat, spots.length || 1);
    mesh.count = spots.length;
    mesh.frustumCulled = false;
    const m = new T.Matrix4();
    const c = new T.Color();
    spots.forEach(([x, y, z, a], k) => {
      m.makeRotationY(a).setPosition(x, y - 0.2, z);
      mesh.setMatrixAt(k, m);
      mesh.setColorAt(k, c.setScalar(0.82 + (k % 5) * 0.045));
    });
    group.add(mesh);
  }
}

// Hundreds of little landmarks would be hundreds of draw calls, which phones hate. Anything that
// does not move gets poured into a few big meshes instead, split up along the lap so the ones
// behind you can still be skipped.
class Pour {
  constructor(T) {
    this.T = T;
    this.solid = new Map();
    this.signs = new Map();
  }

  /** Returns true if every part of the group went in. */
  add(g, home, chunk) {
    const T = this.T;
    g.updateMatrixWorld(true);
    const parts = [];
    let ok = true;
    g.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      if (o.isInstancedMesh || Array.isArray(m) || !(m.vertexColors || m.map)) ok = false;
      else parts.push(o);
    });
    if (!ok) return false;
    const v = new T.Vector3();
    for (const o of parts) {
      const m = o.material;
      const src = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
      const p = src.attributes.position;
      const bag = m.vertexColors ? this.solid : this.signs;
      const key = m.vertexColors ? `${home.uuid}|${!!m.userData.glow}|${chunk}` : `${home.uuid}|${m.uuid}`;
      if (!bag.has(key)) bag.set(key, { home, material: m, pos: [], extra: [] });
      const b = bag.get(key);
      const extra = m.vertexColors ? src.attributes.color : src.attributes.uv;
      for (let k = 0; k < p.count; k++) {
        v.fromBufferAttribute(p, k).applyMatrix4(o.matrixWorld);
        b.pos.push(v.x, v.y, v.z);
        for (let q = 0; q < extra.itemSize; q++) b.extra.push(extra.array[k * extra.itemSize + q]);
      }
      if (src !== o.geometry) src.dispose();
      o.geometry.dispose();
    }
    return true;
  }

  finish() {
    const T = this.T;
    for (const [bag, name, size] of [[this.solid, 'color', 3], [this.signs, 'uv', 2]]) {
      for (const b of bag.values()) {
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute(b.pos, 3));
        g.setAttribute(name, new T.Float32BufferAttribute(b.extra, size));
        g.computeBoundingSphere();
        b.home.add(new T.Mesh(g, b.material));
      }
    }
  }
}

/** Put it all on the track. Returns the per-frame function, if anything moves. */
export function dress({ THREE: T, group, track }) {
  const def = track.def;
  clearLabels();
  const pour = new Pour(T);
  const ticks = [];
  const lapG = new Map();
  const home = (laps) => {
    if (!laps) return group;
    const key = laps.join();
    if (!lapG.has(key)) { const g = track.lapGroup(laps); group.add(g); lapG.set(key, g); }
    return lapG.get(key);
  };
  const put = (name, f, off, o = {}) => {
    const make = PROPS[name];
    if (!make) { console.warn('no prop called', name); return; }
    const i = track.at(f).i;
    const side = Math.sign(o.lat ?? off) || 1;
    const lat = o.lat ?? side * (track.wallAt(i) + Math.abs(off));
    const g = make(T, o);
    if (o.scale) g.scale.setScalar(o.scale);
    track.stand(g, f, lat, o.turn ?? -side * (Math.PI / 2) * 0.82, o.lift ?? 0);
    if (o.level !== undefined) g.position.y = o.level;
    if (g.userData.tick) { home(o.laps).add(g); ticks.push(g.userData.tick); } else if (!pour.add(g, home(o.laps), Math.floor(((f % 1) + 1) % 1 * 14))) home(o.laps).add(g);
  };
  for (const [name, f, off, o] of def.props || []) put(name, f, off, o);
  for (const R of def.rows || []) {
    const span = R.to > R.from ? R.to - R.from : R.to + 1 - R.from;
    const n = Math.max(1, Math.round((span * track.length) / R.every));
    for (let k = 0; k < n; k++) {
      const f = R.from + (span * (k + 0.5)) / n;
      for (const s of R.side ? [R.side] : [-1, 1]) {
        const i = track.at(f).i;
        const p = track.at(f, s * (track.wallAt(i) + R.off));
        // Skip a spot that would land on some other piece of road.
        if (!track.isClear(p.x, p.z, R.room ?? Math.min(R.off * 0.7, 5))) continue;
        const c = R.opts ? R.opts[(k * 2 + (s > 0 ? 1 : 0)) % R.opts.length] : {};
        put(R.p, f, s * R.off, { k: k * 2 + (s > 0 ? 1 : 0), turn: R.turn === undefined ? undefined : R.turn * s, scale: R.scale, laps: R.laps, ...c });
      }
    }
  }
  // Every way in gets arrows: one on the approach and one where the roads split.
  track.branches.forEach((B) => {
    if (B.def.arrows === false) return;
    const i = Math.min(B.N - 1, B.head + 4);
    const p = track.project(B.px[i], B.pz[i], B.mainIndex(i));
    const side = Math.sign(p.lat) || 1;
    const gap = side < 0 ? track.gapL : track.gapR;
    let split = B.i0;
    for (let k = 0; k < 160 && (k < 6 || gap[(B.i0 + k) % track.N]); k++) split = B.i0 + k;
    const o = { dir: side, laps: B.def.laps };
    const first = (B.i0 - Math.round(26 / track.ds) + track.N) % track.N;
    if (!gap[first]) put('arrow', first / track.N, side * 0.7, { ...o, turn: -side * 0.25 });
    put('arrow', ((split + 3) % track.N) / track.N, side * 1.6, { ...o, turn: 0, h: 4.4 });
  });
  pour.finish();
  if (def.crops) plantCrops(T, group, track, def.crops);
  if (def.extra) { const t = def.extra({ THREE: T, group, track, put }); if (t) ticks.push(t); }
  return ticks.length ? (dt) => { for (const t of ticks) t(dt, track); } : null;
}
