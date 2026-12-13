// The eight launch racers, all from Muncie Kombat. Each is a small low-poly 3D model that
// the engine bakes into a 16-angle sprite sheet at startup. Models face -Z.

const mat = (T, color) => new T.MeshLambertMaterial({ color, flatShading: true });

function part(T, g, geo, color, pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0]) {
  const m = new T.Mesh(geo, mat(T, color));
  m.position.set(pos[0], pos[1], pos[2]);
  m.scale.set(scale[0], scale[1], scale[2]);
  m.rotation.set(rot[0], rot[1], rot[2]);
  g.add(m);
  return m;
}
const ball = (T, g, r, color, pos, scale) => part(T, g, new T.SphereGeometry(r, 10, 8), color, pos, scale);
const block = (T, g, w, h, d, color, pos, rot) => part(T, g, new T.BoxGeometry(w, h, d), color, pos, [1, 1, 1], rot);
const tube = (T, g, r, h, color, pos, rot, seg = 10) => part(T, g, new T.CylinderGeometry(r, r, h, seg), color, pos, [1, 1, 1], rot);
const cone = (T, g, r, h, color, pos, rot, seg = 8) => part(T, g, new T.ConeGeometry(r, h, seg), color, pos, [1, 1, 1], rot);
const HALF = Math.PI / 2;

function baseKart(T, color, trim = '#2b2b2b') {
  const g = new T.Group();
  block(T, g, 1.7, 0.42, 2.8, color, [0, 0.62, 0]);
  block(T, g, 1.25, 0.36, 1.1, color, [0, 0.7, -1.4]);
  block(T, g, 0.5, 0.1, 1.2, '#ffffff', [0, 0.86, -0.95]);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) tube(T, g, 0.46, 0.44, '#1d1d1d', [sx * 1.02, 0.46, sz * 1.05], [0, 0, HALF], 12);
  }
  block(T, g, 1.3, 0.95, 0.28, trim, [0, 1.15, 1.0]);
  for (const sx of [-1, 1]) tube(T, g, 0.12, 0.5, '#9a9a9a', [sx * 0.45, 0.95, 1.55], [HALF, 0, 0], 8);
  tube(T, g, 0.3, 0.07, '#111111', [0, 1.4, -0.55], [1.0, 0, 0], 10);
  return g;
}

// Round torso and two hands on the wheel, shared by most racers.
function torso(T, g, color, r = 0.78, handColor = color) {
  ball(T, g, r, color, [0, 1.6, 0.15], [1, 0.95, 0.95]);
  for (const sx of [-1, 1]) ball(T, g, 0.26, handColor, [sx * 0.78, 1.5, -0.55]);
}

function eyes(T, g, y, z, spread = 0.22, r = 0.1) {
  for (const sx of [-1, 1]) {
    ball(T, g, r + 0.05, '#ffffff', [sx * spread, y, z]);
    ball(T, g, r, '#111111', [sx * spread, y, z - 0.07]);
  }
}

const BUILD = {
  'muncie-hippo'(T) {
    const g = baseKart(T, '#f4c60f');
    torso(T, g, '#a25bd6');
    ball(T, g, 0.74, '#a25bd6', [0, 2.45, -0.1]);
    ball(T, g, 0.7, '#dcb8f7', [0, 2.2, -0.72], [1.2, 0.62, 0.8]);
    for (const sx of [-1, 1]) {
      ball(T, g, 0.09, '#4a2368', [sx * 0.3, 2.42, -1.22]);
      ball(T, g, 0.17, '#ffffff', [sx * 0.38, 2.98, -0.42]);
      ball(T, g, 0.09, '#111111', [sx * 0.38, 3.0, -0.55]);
      ball(T, g, 0.22, '#8a3fc0', [sx * 0.66, 3.05, 0.05]);
    }
    return g;
  },
  'painter-dude'(T) {
    const g = baseKart(T, '#f2f2f2');
    torso(T, g, '#4a78c2', 0.78, '#f2c9a0');
    ball(T, g, 0.52, '#f2c9a0', [0, 2.35, -0.1]);
    ball(T, g, 0.95, '#4a2c14', [0, 2.75, 0.12], [1, 0.95, 1]);
    ball(T, g, 0.44, '#4a2c14', [0, 2.05, -0.36], [1, 0.9, 0.7]);
    for (const sx of [-1, 1]) ball(T, g, 0.07, '#111111', [sx * 0.2, 2.45, -0.58]);
    tube(T, g, 0.4, 0.06, '#c68642', [-1.0, 1.55, -0.45], [HALF, 0, 0.3], 10);
    ball(T, g, 0.1, '#e53935', [-1.05, 1.62, -0.55]);
    ball(T, g, 0.1, '#ffd23f', [-0.9, 1.6, -0.38]);
    return g;
  },
  'mad-turkey'(T) {
    const g = baseKart(T, '#d9392b');
    torso(T, g, '#8a5a2b', 0.82);
    tube(T, g, 0.2, 0.8, '#e09a9a', [0, 2.35, -0.2]);
    ball(T, g, 0.38, '#e09a9a', [0, 2.88, -0.3]);
    cone(T, g, 0.14, 0.4, '#f5a623', [0, 2.82, -0.74], [-HALF, 0, 0]);
    ball(T, g, 0.16, '#d11f1f', [0, 2.52, -0.6]);
    for (const sx of [-1, 1]) ball(T, g, 0.06, '#111111', [sx * 0.2, 2.95, -0.55]);
    tube(T, g, 1.5, 0.12, '#e8b04a', [0, 2.2, 0.92], [HALF, 0, 0], 14);
    tube(T, g, 1.15, 0.12, '#b5651d', [0, 2.2, 0.99], [HALF, 0, 0], 14);
    tube(T, g, 0.8, 0.12, '#7a3b0a', [0, 2.2, 1.06], [HALF, 0, 0], 14);
    return g;
  },
  millie(T) {
    const g = baseKart(T, '#19b99a');
    torso(T, g, '#7b5a3c');
    ball(T, g, 0.62, '#7b5a3c', [0, 2.35, -0.1]);
    ball(T, g, 0.32, '#c89f77', [0, 2.15, -0.62]);
    ball(T, g, 0.1, '#e88aa0', [0, 2.28, -0.92]);
    block(T, g, 0.2, 0.2, 0.06, '#ffffff', [0, 1.95, -0.8]);
    for (const sx of [-1, 1]) {
      ball(T, g, 0.2, '#5e432b', [sx * 0.46, 2.88, 0.0]);
      ball(T, g, 0.06, '#111111', [sx * 0.24, 2.5, -0.62]);
    }
    block(T, g, 0.28, 0.1, 2.0, '#4a3623', [0, 1.0, 2.4]);
    return g;
  },
  rocky(T) {
    const g = baseKart(T, '#3a8fdc');
    torso(T, g, '#8d949b');
    ball(T, g, 0.64, '#8d949b', [0, 2.4, -0.1]);
    ball(T, g, 0.55, '#f2f2f2', [0, 2.2, -0.5], [0.85, 0.55, 0.45]);
    block(T, g, 1.0, 0.26, 0.12, '#1a1a1a', [0, 2.52, -0.6]);
    ball(T, g, 0.1, '#111111', [0, 2.28, -0.84]);
    for (const sx of [-1, 1]) {
      cone(T, g, 0.22, 0.45, '#6e757c', [sx * 0.42, 3.0, 0.0]);
      ball(T, g, 0.06, '#ffffff', [sx * 0.24, 2.52, -0.68]);
    }
    for (let i = 0; i < 5; i++) {
      tube(T, g, 0.38 - i * 0.02, 0.42, i % 2 ? '#8d949b' : '#2b2f33', [0, 1.35 + i * 0.36, 1.25 + i * 0.2], [0.5, 0, 0], 9);
    }
    return g;
  },
  chucky(T) {
    const g = baseKart(T, '#2d3f55');
    torso(T, g, '#d9291c');
    ball(T, g, 0.64, '#d9291c', [0, 2.4, -0.05]);
    cone(T, g, 0.3, 0.85, '#d9291c', [0, 3.1, 0.08], [0.5, 0, 0]);
    cone(T, g, 0.22, 0.55, '#f5a623', [0, 2.3, -0.78], [-HALF, 0, 0]);
    ball(T, g, 0.3, '#151515', [0, 2.35, -0.5], [1, 0.9, 0.5]);
    for (const sx of [-1, 1]) {
      ball(T, g, 0.06, '#ffffff', [sx * 0.22, 2.55, -0.62]);
      ball(T, g, 0.34, '#b81f14', [sx * 0.96, 1.6, 0.1], [0.35, 0.8, 1.0]);
    }
    block(T, g, 0.5, 0.1, 1.4, '#b81f14', [0, 1.55, 1.35], [-0.2, 0, 0]);
    return g;
  },
  'fat-cat'(T) {
    const g = baseKart(T, '#2fbf6a');
    ball(T, g, 1.0, '#f08a24', [0, 1.65, 0.1], [1.25, 1.0, 1.1]);
    ball(T, g, 0.75, '#fff1de', [0, 1.55, -0.5], [1, 0.9, 0.5]);
    for (const sx of [-1, 1]) ball(T, g, 0.28, '#f08a24', [sx * 0.98, 1.55, -0.62]);
    ball(T, g, 0.82, '#f08a24', [0, 2.55, -0.1]);
    for (const sx of [-1, 1]) {
      cone(T, g, 0.28, 0.55, '#f08a24', [sx * 0.55, 3.25, 0.0]);
      ball(T, g, 0.1, '#ffffff', [sx * 0.34, 2.75, -0.78]);
      ball(T, g, 0.05, '#2c7a2a', [sx * 0.34, 2.75, -0.86]);
      block(T, g, 0.55, 0.03, 0.03, '#ffffff', [sx * 0.8, 2.35, -0.78]);
    }
    ball(T, g, 0.34, '#fff1de', [0, 2.38, -0.8], [1.2, 0.8, 0.7]);
    ball(T, g, 0.09, '#e85a8a', [0, 2.5, -1.05]);
    for (const dx of [-0.2, 0, 0.2]) block(T, g, 0.1, 0.05, 0.5, '#c9651a', [dx, 3.38, -0.1]);
    tube(T, g, 0.2, 1.6, '#f08a24', [0.6, 1.9, 1.5], [0, 0, -0.4]);
    ball(T, g, 0.21, '#c9651a', [0.9, 2.65, 1.5]);
    return g;
  },
  gertie(T) {
    const g = baseKart(T, '#ee8a25');
    ball(T, g, 0.9, '#a89684', [0, 1.65, 0.45], [1.0, 0.85, 1.45]);
    ball(T, g, 0.5, '#ffffff', [0, 1.7, 1.5]);
    for (const sx of [-1, 1]) ball(T, g, 0.34, '#8d7d6b', [sx * 0.96, 1.8, 0.5], [0.3, 0.7, 1.2]);
    tube(T, g, 0.21, 1.5, '#1b1b1b', [0, 2.75, -0.2], [-0.15, 0, 0]);
    ball(T, g, 0.34, '#1b1b1b', [0, 3.45, -0.3]);
    cone(T, g, 0.14, 0.5, '#111111', [0, 3.4, -0.78], [-HALF, 0, 0]);
    for (const sx of [-1, 1]) {
      block(T, g, 0.07, 0.28, 0.4, '#ffffff', [sx * 0.31, 3.35, -0.3]);
      ball(T, g, 0.06, '#e9e9e9', [sx * 0.2, 3.52, -0.55]);
    }
    block(T, g, 0.7, 0.12, 0.8, '#1b1b1b', [0, 1.95, 2.05], [-0.15, 0, 0]);
    return g;
  },
};

export const ROSTER = [
  { id: 'muncie-hippo', name: 'Muncie Hippo', cls: 'medium', color: '#a25bd6' },
  { id: 'painter-dude', name: 'Painter Dude', cls: 'medium', color: '#4a78c2' },
  { id: 'mad-turkey', name: 'Mad Turkey', cls: 'medium', color: '#d9392b' },
  { id: 'millie', name: 'Millie', cls: 'light', color: '#19b99a' },
  { id: 'rocky', name: 'Rocky', cls: 'light', color: '#3a8fdc' },
  { id: 'chucky', name: 'Chucky', cls: 'light', color: '#d9291c' },
  { id: 'fat-cat', name: 'Fat Cat', cls: 'heavy', color: '#f08a24' },
  { id: 'gertie', name: 'Gertie', cls: 'heavy', color: '#ee8a25' },
].map((r) => ({ ...r, build: BUILD[r.id] }));

export const CLASS_INFO = {
  light: { label: 'LIGHT', note: 'Quick off the line' },
  medium: { label: 'MEDIUM', note: 'Balanced' },
  heavy: { label: 'HEAVY', note: 'Highest top speed' },
};
