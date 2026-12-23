// Landmarks for the trackside. Each builder returns a Group standing on y = 0 whose front faces +Z,
// which is toward oncoming karts once the track stands it up. The scene has no lights, so shading
// is painted into the vertices, and each landmark is one mesh to keep drawing cheap.

const LIGHT = [0.42, 0.78, 0.46];

export class Kit {
  constructor(T) {
    this.T = T;
    this.pos = [];
    this.col = [];
  }

  // Add a geometry with a color, moved, turned and scaled into place.
  add(geo, color, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1]) {
    const T = this.T;
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(m);
    const p = g.attributes.position;
    const base = new T.Color(color);
    const a = new T.Vector3();
    const b = new T.Vector3();
    const c = new T.Vector3();
    const n = new T.Vector3();
    for (let i = 0; i < p.count; i += 3) {
      a.fromBufferAttribute(p, i);
      b.fromBufferAttribute(p, i + 1);
      c.fromBufferAttribute(p, i + 2);
      n.copy(b).sub(a).cross(c.clone().sub(a)).normalize();
      const s = 0.66 + 0.34 * Math.max(0, n.x * LIGHT[0] + n.y * LIGHT[1] + n.z * LIGHT[2]) + (n.y > 0.7 ? 0.08 : 0);
      for (const v of [a, b, c]) {
        this.pos.push(v.x, v.y, v.z);
        this.col.push(base.r * s, base.g * s, base.b * s);
      }
    }
    geo.dispose();
    return this;
  }

  box(w, h, d, color, at, rot) { return this.add(new this.T.BoxGeometry(w, h, d), color, at, rot); }
  tube(r, h, color, at, rot, r2 = r, seg = 10) { return this.add(new this.T.CylinderGeometry(r2, r, h, seg), color, at, rot); }
  cone(r, h, color, at, rot, seg = 10) { return this.add(new this.T.ConeGeometry(r, h, seg), color, at, rot); }
  ball(r, color, at, scale) { return this.add(new this.T.SphereGeometry(r, 9, 7), color, at, [0, 0, 0], scale); }

  // A gable roof: ridge runs along x.
  roof(w, h, d, color, [x, y, z]) {
    const T = this.T;
    const W = w / 2;
    const D = d / 2;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute([
      -W, 0, D, W, 0, D, W, h, 0, -W, 0, D, W, h, 0, -W, h, 0,
      W, 0, -D, -W, 0, -D, -W, h, 0, W, 0, -D, -W, h, 0, W, h, 0,
      W, 0, D, W, 0, -D, W, h, 0, -W, 0, -D, -W, 0, D, -W, h, 0,
    ], 3));
    return this.add(g, color, [x, y, z]);
  }

  // glow: ignore the time of day, for lamps, neon and fire.
  mesh(glow = false) {
    const T = this.T;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.col, 3));
    g.computeBoundingSphere();
    const m = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
    m.userData.glow = glow;
    return new T.Mesh(g, m);
  }

  group(glowing = null) {
    const G = new this.T.Group();
    G.add(this.mesh());
    if (glowing) G.add(glowing.mesh(true));
    return G;
  }
}

// Signs with the same words share one picture. Cleared for each track.
const signs = new Map();
export const clearLabels = () => signs.clear();

export function label(T, text, w, h, bg = '#3d1a63', fg = '#ffd23f', glow = false) {
  const key = [text, (w / h).toFixed(1), bg, fg, glow].join('|');
  if (!signs.has(key)) signs.set(key, signMaterial(T, text, w, h, bg, fg, glow));
  return new T.Mesh(new T.PlaneGeometry(w, h), signs.get(key));
}

function signMaterial(T, text, w, h, bg, fg, glow) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = Math.max(24, Math.round((256 * h) / w));
  const x = c.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = fg;
  let size = Math.round(c.height * 0.72);
  do {
    x.font = `bold ${size}px Impact, "Arial Black", sans-serif`;
    size -= 2;
  } while (size > 9 && x.measureText(text).width > 240);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(text, 128, c.height / 2 + 1);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.generateMipmaps = false;
  t.minFilter = T.LinearFilter;
  const m = new T.MeshBasicMaterial({ map: t });
  m.userData.glow = glow;
  return m;
}

export const CROWD = ['#e63946', '#ffd23f', '#3a8fdc', '#ffffff', '#8e44ad', '#2fbf71', '#ff9f1c'];

export const PROPS = {
  ferris(T) {
    const R = 13;
    const k = new Kit(T);
    for (const z of [-1.6, 1.6]) for (const s of [-1, 1]) k.tube(0.4, 18, '#ffffff', [s * 4.2, 8.2, z], [0, 0, s * 0.48], 0.4, 6);
    k.box(12, 1, 6, '#8e44ad', [0, 0.5, 0]);
    const g = k.group();
    const w = new Kit(T);
    w.add(new T.TorusGeometry(R, 0.35, 5, 28), '#ffd23f', [0, 0, 1.1]).add(new T.TorusGeometry(R, 0.35, 5, 28), '#ffd23f', [0, 0, -1.1]);
    for (let i = 0; i < 6; i++) w.box(R * 2, 0.3, 0.3, i % 2 ? '#ffffff' : '#e63946', [0, 0, 0], [0, 0, (i * Math.PI) / 6]);
    const wheel = w.group();
    wheel.position.y = 16;
    g.add(wheel);
    const cars = [];
    for (let i = 0; i < 12; i++) {
      const c = new Kit(T).box(2, 1.5, 2, CROWD[i % CROWD.length], [0, -1.4, 0]).cone(1.7, 1, '#ffffff', [0, 0.1, 0], [0, 0, 0], 4).group();
      g.add(c);
      cars.push(c);
    }
    let a = 0;
    g.userData.tick = (dt) => {
      a += dt * 0.32;
      wheel.rotation.z = a;
      cars.forEach((c, i) => { const q = a + (i * Math.PI) / 6; c.position.set(Math.cos(q) * R, 16 + Math.sin(q) * R, 0); });
    };
    g.userData.tick(0);
    return g;
  },

  tent(T, { colors = ['#e63946', '#ffffff'], size = 1 } = {}) {
    const k = new Kit(T);
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 1) / n) * Math.PI * 2;
      const r = 6;
      const g = new T.BufferGeometry();
      const p = (a, q, y) => [Math.cos(a) * q, y, Math.sin(a) * q];
      g.setAttribute('position', new T.Float32BufferAttribute([...p(a1, r, 4), ...p(a0, r, 4), 0, 9, 0, ...p(a0, r, 0), ...p(a0, r, 4), ...p(a1, r, 4), ...p(a0, r, 0), ...p(a1, r, 4), ...p(a1, r, 0)], 3));
      k.add(g, colors[i % 2]);
    }
    k.tube(0.12, 2.4, '#ffd23f', [0, 10, 0], [0, 0, 0], 0.12, 5).box(1.6, 0.9, 0.1, '#8e44ad', [0.8, 10.8, 0]);
    const g = k.group();
    g.scale.setScalar(size);
    return g;
  },

  stand(T, { text = 'LEMON SHAKE', color = '#ffd23f' } = {}) {
    const k = new Kit(T);
    k.box(7, 3, 4, color, [0, 1.5, 0]).box(6.4, 1.6, 0.2, '#2b1245', [0, 2.6, 2]).box(7.4, 0.3, 1.4, '#ffffff', [0, 1.7, 2.5]);
    for (let i = 0; i < 8; i++) k.box(0.95, 0.2, 2.4, i % 2 ? '#e63946' : '#ffffff', [-3.35 + i * 0.957, 3.9, 2.7], [0.32, 0, 0]);
    k.box(7.2, 0.3, 4.2, '#ffffff', [0, 4.2, 0]);
    const g = k.group();
    const l = label(T, text, 7, 1.7);
    l.position.set(0, 5.3, 1.2);
    g.add(l);
    return g;
  },

  grandstand(T, { w = 44 } = {}) {
    const k = new Kit(T);
    const rows = 7;
    for (let r = 0; r < rows; r++) k.box(w, 1.1, 1.8, r % 2 ? '#c9ced8' : '#aeb5c4', [0, 0.6 + r * 1.15, -r * 1.7]);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < w / 1.7 - 1; c++) {
        const h = (r * 31 + c * 17) % 11;
        if (h < 3) continue;
        k.box(0.8, 1.1, 0.7, CROWD[(r * 5 + c * 3) % CROWD.length], [-w / 2 + 1.2 + c * 1.7, 1.7 + r * 1.15, -r * 1.7 - 0.2]);
        k.box(0.55, 0.55, 0.55, ['#f1c9a5', '#8d5a3b', '#e0ac7e'][(r + c) % 3], [-w / 2 + 1.2 + c * 1.7, 2.5 + r * 1.15, -r * 1.7 - 0.2]);
      }
    }
    for (let x = -w / 2 + 2; x <= w / 2 - 2; x += (w - 4) / 4) k.tube(0.3, 15, '#ffffff', [x, 7.5, -12.6], [0, 0, 0], 0.3, 6);
    k.box(w + 3, 0.5, 14, '#8e44ad', [0, 14.6, -7], [0.12, 0, 0]);
    return k.group();
  },

  barn(T) {
    const k = new Kit(T);
    k.box(16, 8, 11, '#c0392b', [0, 4, 0]).roof(17.5, 5, 13, '#5d4b57', [0, 8, 0]);
    k.box(5, 5.6, 0.3, '#ffffff', [0, 2.8, 5.55]).box(4.3, 5, 0.32, '#8f2a20', [0, 2.5, 5.62]);
    k.box(0.4, 6.4, 0.34, '#ffffff', [0, 2.6, 5.7], [0, 0, 0.7]).box(0.4, 6.4, 0.34, '#ffffff', [0, 2.6, 5.7], [0, 0, -0.7]);
    k.box(2, 2, 0.3, '#ffffff', [-5.2, 5, 5.55]).box(2, 2, 0.3, '#ffffff', [5.2, 5, 5.55]);
    return k.group();
  },

  lightpole(T) {
    const k = new Kit(T);
    k.tube(0.35, 18, '#8a8fa0', [0, 9, 0], [0, 0, 0], 0.25, 6).box(6, 2.6, 0.5, '#5a6072', [0, 18, 0]);
    for (const x of [-2, 0, 2]) for (const y of [17.4, 18.6]) k.box(1.4, 0.9, 0.3, '#fff6c9', [x, y, 0.35]);
    return k.group();
  },

  wreck(T, { color = '#3a8fdc', flip = false } = {}) {
    const k = new Kit(T);
    k.box(3.6, 1.3, 7.4, color, [0, 1.25, 0], [0, 0, 0.05]).box(3, 1.1, 3.2, '#2a2f3d', [0, 2.3, -0.3], [0.05, 0, -0.06]).box(3.1, 0.25, 2.6, color, [0.1, 2.95, -0.3], [0.1, 0, -0.1]);
    k.box(3.3, 0.3, 2.2, color, [0, 2.1, 2.8], [-0.5, 0, 0]).box(3.8, 0.5, 0.4, '#b8bdc9', [0.1, 0.9, 3.8], [0, 0.1, 0.1]);
    for (const x of [-1.8, 1.8]) for (const z of [-2.4, 2.4]) k.tube(0.75, 0.6, '#1b1b22', [x, 0.75, z], [0, 0, Math.PI / 2], 0.75, 9);
    const n = label(T, String(7 + (color.charCodeAt(1) % 89)), 2, 1.3, '#ffffff', '#111111');
    n.position.set(1.86, 1.35, 0.2);
    n.rotation.y = Math.PI / 2;
    const g = k.group();
    g.add(n);
    if (flip) { g.rotation.z = Math.PI; g.position.y = 3; const o = new T.Group(); o.add(g); return o; }
    return g;
  },

  hay(T) {
    const k = new Kit(T);
    for (const [x, y, z] of [[-1.5, 0.9, 0], [1.5, 0.9, 0.2], [0, 0.9, -2], [0, 2.7, -0.6]]) k.box(2.8, 1.8, 1.8, '#e8b93c', [x, y, z]).box(0.2, 1.85, 1.85, '#a8741a', [x - 0.7, y, z]).box(0.2, 1.85, 1.85, '#a8741a', [x + 0.7, y, z]);
    return k.group();
  },

  shelter(T) {
    const k = new Kit(T);
    for (const x of [-7, 0, 7]) for (const z of [-4, 4]) k.box(0.7, 5, 0.7, '#8a5a34', [x, 2.5, z]);
    k.roof(18, 4, 12, '#6b7f3a', [0, 5, 0]).box(16, 0.3, 10, '#c7c2b6', [0, 0.15, 0]);
    for (const x of [-4, 4]) k.box(5, 0.3, 1.6, '#b9794a', [x, 1.6, 0]).box(5, 0.25, 0.7, '#b9794a', [x, 0.9, 1.6]).box(5, 0.25, 0.7, '#b9794a', [x, 0.9, -1.6]);
    return k.group();
  },

  scoreboard(T, { text = 'HOME 5  GUEST 2' } = {}) {
    const k = new Kit(T);
    k.box(1, 9, 1, '#4a4f5e', [-6, 4.5, -0.6]).box(1, 9, 1, '#4a4f5e', [6, 4.5, -0.6]).box(17, 7.4, 0.8, '#14532d', [0, 9.4, -0.5]);
    const g = k.group();
    const a = label(T, 'McCULLOCH PARK', 16, 2.4, '#14532d', '#ffffff');
    a.position.set(0, 11.6, 0);
    const b = label(T, text, 14, 2.6, '#0b1f13', '#ffd23f');
    b.position.set(0, 8, 0);
    g.add(a, b);
    return g;
  },

  backstop(T) {
    const k = new Kit(T);
    for (let i = -2; i <= 2; i++) k.tube(0.2, 8, '#6d7486', [i * 4, 4, Math.abs(i) * 1.3], [0, 0, 0], 0.2, 5);
    for (let y = 1; y <= 7; y += 2) for (let i = -2; i < 2; i++) k.box(4.3, 0.12, 0.12, '#8d94a6', [i * 4 + 2, y, (Math.abs(i) + Math.abs(i + 1)) * 0.65], [0, i < 0 ? 0.31 : -0.31, 0]);
    k.box(6, 2.2, 3, '#3a8fdc', [-13, 1.1, 3]).box(6, 2.2, 3, '#c0392b', [13, 1.1, 3]);
    return k.group();
  },

  // The tall wooden starting tower soapbox racers roll down from.
  startTower(T) {
    const k = new Kit(T);
    for (const x of [-6, 6]) for (const z of [-3, 3]) k.box(0.8, 12, 0.8, '#a8703d', [x, 6, z]);
    k.box(14, 0.6, 8, '#c08a4f', [0, 9, 0]).roof(15.5, 4, 9.5, '#8e44ad', [0, 12, 0]);
    k.box(0.4, 13, 0.4, '#a8703d', [-6, 5, 3.2], [0, 0, 0.0]).box(13.4, 0.4, 0.3, '#a8703d', [0, 4.6, 3.2], [0, 0, 0.62]).box(13.4, 0.4, 0.3, '#a8703d', [0, 4.6, 3.2], [0, 0, -0.62]);
    k.box(13, 1, 0.3, '#ffffff', [0, 10, 3.9]);
    const g = k.group();
    const l = label(T, 'SOAPBOX HILL', 12, 2);
    l.position.set(0, 11.2, 4.2);
    g.add(l);
    return g;
  },

  soapbox(T, { color = '#e63946', number = '34' } = {}) {
    const k = new Kit(T);
    k.box(1.5, 1, 4.6, color, [0, 1, 0]).cone(0.85, 2, color, [0, 1, 3.2], [Math.PI / 2, 0, 0.78], 4).box(1, 0.6, 1.2, '#1b1b22', [0, 1.5, -0.6]).ball(0.5, '#f1c9a5', [0, 2.1, -0.6]).ball(0.55, '#ffffff', [0, 2.25, -0.65], [1, 0.8, 1]);
    for (const x of [-1.2, 1.2]) for (const z of [-1.7, 1.9]) k.tube(0.6, 0.2, '#1b1b22', [x, 0.6, z], [0, 0, Math.PI / 2], 0.6, 9);
    const g = k.group();
    const l = label(T, number, 1.4, 0.8, '#ffffff', '#111111');
    l.position.set(0.77, 1.05, 0.7);
    l.rotation.y = Math.PI / 2;
    g.add(l);
    return g;
  },

  watertower(T) {
    const k = new Kit(T);
    for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.78; k.tube(0.4, 20, '#c9ced8', [Math.cos(a) * 4, 10, Math.sin(a) * 4], [0, 0, 0], 0.4, 6); }
    k.tube(1, 20, '#aeb5c4', [0, 10, 0], [0, 0, 0], 1, 8).ball(6.5, '#eef1f6', [0, 23, 0], [1, 0.8, 1]).tube(6.6, 1, '#8e44ad', [0, 23, 0], [0, 0, 0], 6.6, 14);
    return k.group();
  },

  house(T, { color = '#7fb7d9' } = {}) {
    const k = new Kit(T);
    k.box(9, 5.5, 8, color, [0, 2.75, 0]).roof(10.5, 3.6, 9.5, '#6a4a3c', [0, 5.5, 0]).box(1.7, 3.2, 0.2, '#7a3b2a', [0, 1.6, 4.05]);
    k.box(1.8, 1.8, 0.2, '#fff6c9', [-2.8, 3, 4.05]).box(1.8, 1.8, 0.2, '#fff6c9', [2.8, 3, 4.05]).box(9, 0.3, 2.4, '#d9d2c3', [0, 0.4, 5]);
    for (const x of [-4, 4]) k.box(0.3, 3.4, 0.3, '#ffffff', [x, 2, 6]);
    k.box(9.4, 0.3, 2.8, '#6a4a3c', [0, 3.9, 5.1], [0.12, 0, 0]);
    return k.group();
  },

  building(T, { text = '', color = '#b5543f' } = {}) {
    const k = new Kit(T);
    k.box(15, 13, 11, color, [0, 6.5, 0]).box(15.8, 1, 11.8, '#e9e2d0', [0, 13.2, 0]).box(15.2, 0.6, 11.2, '#e9e2d0', [0, 4.4, 0]);
    for (const y of [6.8, 10.4]) for (const x of [-5.4, -1.8, 1.8, 5.4]) k.box(1.9, 2.2, 0.2, '#bfe3f7', [x, y, 5.55]);
    k.box(4, 3.4, 0.2, '#bfe3f7', [-4.6, 2, 5.55]).box(4, 3.4, 0.2, '#bfe3f7', [4.6, 2, 5.55]).box(2.4, 3.6, 0.2, '#3d2a20', [0, 1.8, 5.6]);
    const g = k.group();
    if (text) {
      const l = label(T, text.toUpperCase(), 14, 2.2);
      l.position.set(0, 15.2, 5.2);
      g.add(l);
    }
    return g;
  },
};

// A pin called "Cornerstone" or "old water tower" picks the closest thing above.
const MATCH = [
  [/ferris|wheel/i, 'ferris'], [/tent|circus/i, 'tent'], [/grandstand|bleacher|stands/i, 'grandstand'], [/barn|farm/i, 'barn'],
  [/water ?tower/i, 'watertower'], [/shelter|pavilion|picnic/i, 'shelter'], [/scoreboard/i, 'scoreboard'], [/backstop|diamond|baseball/i, 'backstop'],
  [/hay|straw/i, 'hay'], [/wreck|junk|derby car/i, 'wreck'], [/soapbox/i, 'soapbox'], [/light/i, 'lightpole'],
  [/house|home|mansion|shack/i, 'house'], [/stand|food|lemon|pizza|ice cream/i, 'stand'],
];

export function landmark(T, name) {
  for (const [re, key] of MATCH) if (re.test(name)) return PROPS[key](T, key === 'stand' ? { text: name.toUpperCase() } : {});
  const colors = ['#b5543f', '#d9b382', '#7f8fa8', '#c98a5b'];
  return PROPS.building(T, { text: name, color: colors[name.length % colors.length] });
}

/** Default decorator for imported tracks: put each named pin beside the road. */
export function placeLandmarks({ THREE, group, track }) {
  const ticks = [];
  for (const m of track.def.landmarks || []) {
    const g = landmark(THREE, m.name);
    // Face the road.
    group.add(track.stand(g, m.f, m.lat, -Math.sign(m.lat) * (Math.PI / 2) * 0.75));
    if (g.userData.tick) ticks.push(g.userData.tick);
  }
  return ticks.length ? (dt) => ticks.forEach((t) => t(dt)) : null;
}
