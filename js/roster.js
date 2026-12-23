// The sixteen racers, all from Muncie Kombat, plus the cup bosses. Each is a small low-poly 3D model that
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
  host(T) {
    // His desk is the kart.
    const g = baseKart(T, '#7a4a2a', '#2b3a5c');
    block(T, g, 2.1, 0.5, 0.7, '#8f5a34', [0, 1.05, -1.25]);
    tube(T, g, 0.14, 0.34, '#ffffff', [0.7, 1.45, -1.3]);
    tube(T, g, 0.05, 0.6, '#bbbbbb', [-0.5, 1.6, -1.3], [0.4, 0, 0], 6);
    ball(T, g, 0.14, '#222222', [-0.5, 1.9, -1.42]);
    torso(T, g, '#2b3a5c', 0.78, '#f2c9a0');
    block(T, g, 0.3, 0.7, 0.1, '#ffffff', [0, 1.75, -0.6]);
    block(T, g, 0.14, 0.62, 0.12, '#c0204f', [0, 1.72, -0.64]);
    ball(T, g, 0.58, '#f2c9a0', [0, 2.45, -0.1], [0.9, 1.1, 0.95]);
    ball(T, g, 0.52, '#8a5a34', [0, 2.86, 0.06], [1.02, 0.6, 1.02]);
    for (const sx of [-1, 1]) { tube(T, g, 0.17, 0.05, '#1a1a1a', [sx * 0.22, 2.55, -0.62], [HALF, 0, 0], 10); ball(T, g, 0.11, '#dff1ff', [sx * 0.22, 2.55, -0.65], [1, 1, 0.4]); }
    block(T, g, 0.36, 0.13, 0.06, '#ffffff', [0, 2.2, -0.62]);
    block(T, g, 0.05, 0.13, 0.08, '#3a1a1a', [0, 2.2, -0.63]);
    return g;
  },
  ballin(T) {
    const g = baseKart(T, '#8e44ad', '#ffffff');
    ball(T, g, 0.55, '#ff7a1a', [0, 1.15, -1.75]);
    torso(T, g, '#8e44ad', 0.82, '#7a4a2f');
    block(T, g, 0.5, 0.42, 0.08, '#ffffff', [0, 1.75, -0.6]);
    for (const sx of [-1, 1]) ball(T, g, 0.3, '#7a4a2f', [sx * 0.8, 1.9, 0], [0.8, 1.2, 0.8]);
    ball(T, g, 0.56, '#7a4a2f', [0, 2.62, -0.1], [0.92, 1.1, 0.95]);
    tube(T, g, 0.57, 0.16, '#ffffff', [0, 2.86, -0.1], [0, 0, 0], 12);
    ball(T, g, 0.5, '#1a1210', [0, 2.98, -0.04], [1, 0.55, 1]);
    eyes(T, g, 2.66, -0.6, 0.2, 0.07);
    block(T, g, 0.34, 0.09, 0.05, '#ffffff', [0, 2.33, -0.6]);
    return g;
  },
  wolfe(T) {
    const g = baseKart(T, '#f4f4f4', '#e0207a');
    torso(T, g, '#fafafa', 0.8, '#6d7480');
    block(T, g, 0.4, 0.7, 0.08, '#e0207a', [0, 1.75, -0.62]);
    ball(T, g, 0.66, '#6d7480', [0, 2.5, -0.05]);
    ball(T, g, 0.34, '#8e96a4', [0, 2.35, -0.66], [0.8, 0.7, 1.5]);
    ball(T, g, 0.12, '#111111', [0, 2.45, -1.14]);
    for (const sx of [-1, 1]) { cone(T, g, 0.24, 0.62, '#5a616c', [sx * 0.42, 3.15, 0.02]); block(T, g, 0.42, 0.18, 0.08, '#111111', [sx * 0.24, 2.66, -0.6]); }
    tube(T, g, 0.24, 1.3, '#6d7480', [0.5, 1.7, 1.55], [0.7, 0, -0.4]);
    ball(T, g, 0.26, '#e8ebf0', [0.8, 2.15, 1.95]);
    return g;
  },
  em(T) {
    const g = baseKart(T, '#3f6b5a', '#7a4a2a');
    for (const sx of [-1, 1]) for (const [z, c] of [[1.2, '#c0392b'], [0.9, '#2f5f9e'], [1.5, '#d9a441']]) block(T, g, 0.22, 0.6, 0.25, c, [sx * 0.55, 1.95, z]);
    ball(T, g, 0.95, '#7a4f9a', [0, 1.55, 0.1], [1, 0.9, 1]);
    torso(T, g, '#7a4f9a', 0.72, '#f2d0b0');
    tube(T, g, 0.3, 0.22, '#ffffff', [0, 2.12, -0.05], [0, 0, 0], 12);
    ball(T, g, 0.5, '#f2d0b0', [0, 2.5, -0.12]);
    ball(T, g, 0.56, '#8a5a34', [0, 2.62, 0.06], [1.05, 0.95, 0.95]);
    tube(T, g, 0.95, 0.1, '#e8d8b8', [0, 2.95, -0.05], [-0.1, 0, 0], 16);
    tube(T, g, 0.5, 0.36, '#e8d8b8', [0, 3.12, 0], [-0.1, 0, 0], 12);
    ball(T, g, 0.2, '#c0204f', [0.4, 3.12, -0.35]);
    ball(T, g, 0.17, '#ffd23f', [0.15, 3.14, -0.48]);
    eyes(T, g, 2.5, -0.56, 0.18, 0.06);
    return g;
  },
  tinman(T) {
    const g = baseKart(T, '#7f8ca0', '#aab6c6');
    tube(T, g, 0.75, 1.3, '#b9c4d2', [0, 1.75, 0.1], [0, 0, 0], 12);
    for (const y of [1.3, 2.1]) tube(T, g, 0.78, 0.1, '#8f9cb0', [0, y, 0.1], [0, 0, 0], 12);
    for (const sx of [-1, 1]) { tube(T, g, 0.17, 0.9, '#aab6c6', [sx * 0.85, 1.7, -0.2], [0.9, 0, 0], 8); ball(T, g, 0.24, '#8f9cb0', [sx * 0.8, 1.45, -0.62]); }
    tube(T, g, 0.5, 0.8, '#c9d3df', [0, 2.8, 0], [0, 0, 0], 12);
    cone(T, g, 0.6, 0.7, '#8f9cb0', [0, 3.5, 0], [0, 0, 0], 12);
    eyes(T, g, 2.86, -0.48, 0.2, 0.09);
    block(T, g, 0.4, 0.07, 0.06, '#4a5464', [0, 2.58, -0.5]);
    block(T, g, 0.26, 0.26, 0.08, '#e63946', [0.25, 1.95, -0.66], [0, 0, 0.78]);
    return g;
  },
  bunyon(T) {
    const g = baseKart(T, '#8a5a34', '#5a3a22');
    tube(T, g, 0.55, 2.6, '#9a6a3e', [0, 0.85, -0.3], [HALF, 0, 0], 12);
    tube(T, g, 0.45, 0.06, '#e8c98a', [0, 0.85, -1.62], [HALF, 0, 0], 12);
    ball(T, g, 0.98, '#d62839', [0, 1.75, 0.15], [1.1, 1, 0.95]);
    for (const sx of [-1, 1]) { ball(T, g, 0.32, '#f0c096', [sx * 0.95, 1.6, -0.55]); block(T, g, 0.16, 1.3, 0.08, '#2f4f9a', [sx * 0.4, 1.85, -0.72]); }
    block(T, g, 1.7, 0.12, 0.1, '#5c1220', [0, 1.9, -0.76]);
    ball(T, g, 0.62, '#f0c096', [0, 2.8, -0.05]);
    ball(T, g, 0.64, '#2a1a12', [0, 2.55, -0.16], [1.02, 0.8, 1.02]);
    ball(T, g, 0.34, '#f0c096', [0, 2.85, -0.46], [1.1, 0.7, 0.8]);
    tube(T, g, 0.62, 0.4, '#d62839', [0, 3.2, 0], [0, 0, 0], 12);
    ball(T, g, 0.2, '#ffffff', [0, 3.5, 0]);
    eyes(T, g, 2.92, -0.68, 0.2, 0.06);
    return g;
  },
  possum(T) {
    // Rides in a trash can on wheels.
    const g = baseKart(T, '#5a6470');
    tube(T, g, 0.95, 1.2, '#8b95a3', [0, 1.35, 0.15], [0, 0, 0], 12);
    for (const y of [1.0, 1.4, 1.8]) tube(T, g, 0.98, 0.08, '#6d7683', [0, y, 0.15], [0, 0, 0], 12);
    ball(T, g, 0.6, '#c9ccd2', [0, 2.3, 0.05]);
    for (const sx of [-1, 1]) ball(T, g, 0.22, '#e8b0b8', [sx * 0.72, 2.0, -0.6]);
    ball(T, g, 0.5, '#f4f4f4', [0, 2.65, -0.15]);
    cone(T, g, 0.3, 0.85, '#f4f4f4', [0, 2.5, -0.78], [-HALF, 0, 0]);
    ball(T, g, 0.12, '#e88aa0', [0, 2.5, -1.2]);
    for (const sx of [-1, 1]) { ball(T, g, 0.24, '#2b2b33', [sx * 0.42, 3.08, 0.0], [1, 1, 0.4]); ball(T, g, 0.1, '#111111', [sx * 0.24, 2.76, -0.56]); }
    for (let i = 0; i < 4; i++) block(T, g, 0.07, 0.1, 0.05, '#ffffff', [(i - 1.5) * 0.12, 2.27, -0.92]);
    tube(T, g, 0.09, 1.7, '#e8b0b8', [0.35, 2.4, 1.2], [0.5, 0, -0.5], 7);
    tube(T, g, 1.0, 0.1, '#aab3bf', [-0.9, 1.5, 1.0], [0.5, 0, 1.3], 12);
    return g;
  },
  dan(T) {
    const g = baseKart(T, '#2b0f14', '#ff7a1a');
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) cone(T, g, 0.24, 0.8, i % 2 ? '#ffd23f' : '#ff7a1a', [sx * 0.95, 0.85 + i * 0.05, 1.2 + i * 0.34], [HALF * 0.8, 0, 0]);
    torso(T, g, '#d11f2a', 0.88, '#d11f2a');
    block(T, g, 1.2, 1.1, 0.1, '#1a1a22', [0, 1.7, 0.95], [-0.15, 0, 0]);
    ball(T, g, 0.62, '#d11f2a', [0, 2.55, -0.1]);
    for (const sx of [-1, 1]) { cone(T, g, 0.17, 0.7, '#f1e4c8', [sx * 0.42, 3.15, -0.12], [0, 0, sx * -0.4]); ball(T, g, 0.11, '#ffe34a', [sx * 0.22, 2.65, -0.64]); block(T, g, 0.3, 0.07, 0.06, '#1a1a22', [sx * 0.22, 2.8, -0.66], [0, 0, sx * 0.35]); }
    cone(T, g, 0.2, 0.45, '#1a1a22', [0, 2.05, -0.6], [Math.PI, 0, 0]);
    block(T, g, 0.44, 0.08, 0.05, '#ffffff', [0, 2.35, -0.68]);
    tube(T, g, 0.06, 2.4, '#ffb020', [1.15, 2.0, 0.3], [0.2, 0, -0.2], 6);
    for (const dx of [-0.2, 0, 0.2]) cone(T, g, 0.06, 0.45, '#ffb020', [1.4 + dx, 3.35, 0.05], [0.2, 0, -0.2], 5);
    return g;
  },

  // ---------- bosses ----------
  bubba(T) {
    // A lifted truck with a very large man in it.
    const g = new T.Group();
    block(T, g, 2.0, 0.6, 3.2, '#e63946', [0, 1.35, 0]);
    block(T, g, 1.9, 0.3, 0.2, '#d9dee6', [0, 1.2, -1.65]);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { tube(T, g, 0.72, 0.6, '#1d1d1d', [sx * 1.15, 0.72, sz * 1.1], [0, 0, HALF], 12); tube(T, g, 0.3, 0.64, '#d9dee6', [sx * 1.15, 0.72, sz * 1.1], [0, 0, HALF], 8); }
    ball(T, g, 1.0, '#ff9f1c', [0, 2.2, 0.1], [1.1, 1, 1]);
    for (const sx of [-1, 1]) ball(T, g, 0.3, '#f0b890', [sx * 0.95, 2.1, -0.6]);
    ball(T, g, 0.62, '#f0b890', [0, 3.15, -0.05]);
    ball(T, g, 0.5, '#a8562a', [0, 2.85, -0.3], [1.1, 0.8, 0.9]);
    ball(T, g, 0.6, '#2f8a3a', [0, 3.4, 0.02], [1.04, 0.62, 1.04]);
    block(T, g, 0.8, 0.08, 0.6, '#2f8a3a', [0, 3.35, -0.72]);
    eyes(T, g, 3.18, -0.62, 0.2, 0.06);
    tube(T, g, 0.05, 2.2, '#ffffff', [1.0, 2.7, 1.4], [0, 0, 0], 6);
    block(T, g, 0.06, 0.6, 1.0, '#ffd23f', [1.0, 3.5, 1.9]);
    return g;
  },
  mallcop(T) {
    const g = baseKart(T, '#f4f4f4', '#2f5f9e');
    block(T, g, 1.5, 0.22, 0.4, '#2b2b33', [0, 1.05, -0.95]);
    ball(T, g, 0.18, '#ff2a2a', [-0.45, 1.25, -0.95]);
    ball(T, g, 0.18, '#3a8fff', [0.45, 1.25, -0.95]);
    ball(T, g, 0.92, '#6fa0d9', [0, 1.7, 0.1], [1.1, 1, 1]);
    for (const sx of [-1, 1]) ball(T, g, 0.27, '#f2c9a0', [sx * 0.9, 1.55, -0.55]);
    ball(T, g, 0.14, '#ffd23f', [-0.36, 1.95, -0.78]);
    block(T, g, 0.16, 0.6, 0.08, '#1a1a22', [0, 1.75, -0.84]);
    ball(T, g, 0.58, '#f2c9a0', [0, 2.6, -0.05]);
    block(T, g, 0.5, 0.13, 0.14, '#6b3f22', [0, 2.42, -0.6]);
    tube(T, g, 0.62, 0.3, '#22355e', [0, 3.0, -0.02], [0, 0, 0], 12);
    block(T, g, 0.8, 0.07, 0.4, '#15213c', [0, 2.88, -0.6]);
    eyes(T, g, 2.66, -0.58, 0.19, 0.06);
    return g;
  },
  sammy(T) {
    // Towing the front porch of something he owns.
    const g = baseKart(T, '#8a8f6a', '#5a4030');
    block(T, g, 1.7, 1.0, 0.7, '#b9a98a', [0, 1.35, 1.75]);
    block(T, g, 1.9, 0.12, 1.0, '#6a4a3c', [0, 1.95, 1.75], [0.18, 0, 0.12]);
    block(T, g, 0.4, 0.6, 0.05, '#3d2a20', [-0.3, 1.2, 2.12]);
    block(T, g, 0.5, 0.35, 0.05, '#fff8e0', [0.4, 1.45, 2.12]);
    torso(T, g, '#5f6f3a', 0.86, '#e8b89a');
    block(T, g, 0.34, 0.7, 0.08, '#fff2c4', [0, 1.75, -0.66]);
    block(T, g, 0.16, 0.6, 0.1, '#c0392b', [0, 1.72, -0.7]);
    ball(T, g, 0.58, '#e8b89a', [0, 2.52, -0.08], [1.05, 1, 1]);
    for (const sx of [-1, 1]) ball(T, g, 0.24, '#5a4030', [sx * 0.52, 2.55, 0.05]);
    tube(T, g, 0.75, 0.08, '#4a3a2a', [0, 2.92, -0.08], [0, 0, 0], 14);
    tube(T, g, 0.46, 0.4, '#4a3a2a', [0, 3.12, -0.04], [0, 0, 0], 12);
    tube(T, g, 0.07, 0.6, '#8a5a34', [0.28, 2.32, -0.85], [HALF, 0, 0.3], 6);
    ball(T, g, 0.09, '#ff7a1a', [0.36, 2.32, -1.15]);
    eyes(T, g, 2.6, -0.6, 0.19, 0.06);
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
  { id: 'em', name: 'East End Em', cls: 'light', color: '#7a4f9a' },
  { id: 'possum', name: 'Petey Possum', cls: 'light', color: '#aab3bf' },
  { id: 'host', name: 'Late Night Host', cls: 'medium', color: '#2b3a5c' },
  { id: 'ballin', name: 'Mr. Basketball', cls: 'medium', color: '#ff7a1a' },
  { id: 'wolfe', name: 'Coke Wolf', cls: 'medium', color: '#e0207a' },
  { id: 'tinman', name: 'Kilgore Tin Man', cls: 'heavy', color: '#8f9cb0' },
  { id: 'bunyon', name: 'Tim Bunyon', cls: 'heavy', color: '#8a1220' },
  { id: 'dan', name: 'Devil Dan', cls: 'heavy', color: '#ff2a2a' },
].map((r) => ({ ...r, build: BUILD[r.id] }));

// Two karts that always have it in for you, and what they say about it.
const GRUDGE = {
  'muncie-hippo': ['fat-cat', 'dan'], 'painter-dude': ['chucky', 'em'], 'mad-turkey': ['bunyon', 'fat-cat'], millie: ['rocky', 'possum'],
  rocky: ['millie', 'mad-turkey'], chucky: ['ballin', 'painter-dude'], 'fat-cat': ['muncie-hippo', 'host'], gertie: ['muncie-hippo', 'wolfe'],
  em: ['painter-dude', 'host'], possum: ['rocky', 'gertie'], host: ['fat-cat', 'em'], ballin: ['chucky', 'tinman'],
  wolfe: ['gertie', 'dan'], tinman: ['bunyon', 'ballin'], bunyon: ['tinman', 'mad-turkey'], dan: ['muncie-hippo', 'wolfe'],
};
export const rivalsOf = (id) => GRUDGE[id] || [];

// One boss for each cup. gear is what they never run out of.
export const BOSSES = {
  bubba: { id: 'bubba', name: 'Big Bubba', cls: 'heavy', color: '#e63946', scale: 1.3, gear: { every: 7, items: ['barrels', 'honk', 'boost'] }, line: 'Your lil buggy gonna fit under my truck.' },
  mallcop: { id: 'mallcop', name: 'The Mall Cop', cls: 'medium', color: '#2f5f9e', scale: 1.2, gear: { every: 6.5, items: ['honk', 'jar', 'boost'] }, line: 'No karts in the concourse. Pull over.' },
  sammy: { id: 'sammy', name: 'Sammy Slumlord', cls: 'medium', color: '#5f6f3a', scale: 1.2, gear: { every: 6, items: ['notice', 'pothole', 'boost'] }, line: 'You are three laps behind on the rent.' },
  dan: { id: 'dan', name: 'Devil Dan', cls: 'heavy', color: '#ff2a2a', scale: 1.35, gear: { every: 5, items: ['jar3', 'notice', 'boost3', 'pothole'] }, line: 'Fill the potholes? I DIG the potholes.' },
};
for (const b of Object.values(BOSSES)) b.build = BUILD[b.id];

export const CLASS_INFO = {
  light: { label: 'LIGHT', note: 'Quick off the line' },
  medium: { label: 'MEDIUM', note: 'Balanced' },
  heavy: { label: 'HEAVY', note: 'Highest top speed' },
};
