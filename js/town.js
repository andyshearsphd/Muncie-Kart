// More landmarks, one group per track. Same rules as props.js: each stands on y = 0 and faces +Z.
import { Kit, label, CROWD, PROPS } from './props.js';

const K = (T) => new Kit(T);
const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };
const pickOf = (a, k) => a[((k % a.length) + a.length) % a.length];

// A person, about 1.9 units tall. Used for students, painters, fans and mechanics.
export function person(k, x, z, shirt, { skin = '#e0ac7e', pants = '#34405c', hat = null, y = 0, s = 1 } = {}) {
  k.box(0.55 * s, 0.85 * s, 0.4 * s, pants, [x, y + 0.42 * s, z]).box(0.75 * s, 0.8 * s, 0.45 * s, shirt, [x, y + 1.2 * s, z]).ball(0.32 * s, skin, [x, y + 1.9 * s, z]);
  if (hat) k.tube(0.42 * s, 0.14 * s, hat, [x, y + 2.12 * s, z]).tube(0.28 * s, 0.3 * s, hat, [x, y + 2.25 * s, z]);
  return k;
}

function car(k, color, [x, y, z] = [0, 0, 0]) {
  k.box(2.7, 0.95, 6, color, [x, y + 0.95, z]).box(2.3, 0.85, 3, '#253248', [x, y + 1.8, z - 0.3]).box(2.2, 0.16, 2.5, color, [x, y + 2.28, z - 0.35]);
  for (const a of [-1.25, 1.25]) for (const b of [-1.9, 1.9]) k.tube(0.55, 0.4, '#1b1b22', [x + a, y + 0.55, z + b], [0, 0, Math.PI / 2], 0.55, 8);
  k.box(0.6, 0.3, 0.1, '#fff6c9', [x - 0.9, y + 1.05, z + 3.02]).box(0.6, 0.3, 0.1, '#fff6c9', [x + 0.9, y + 1.05, z + 3.02]);
  k.box(0.6, 0.3, 0.1, '#e63946', [x - 0.9, y + 1.05, z - 3.02]).box(0.6, 0.3, 0.1, '#e63946', [x + 0.9, y + 1.05, z - 3.02]);
  return k;
}

const CARS = ['#e63946', '#3a8fdc', '#ffffff', '#2fbf71', '#ffd23f', '#8e9aae', '#ff9f1c', '#6b4fa0'];

export const TOWN = {
  // ----- roads and town -----
  parked(T, { k: n = 0, count = 4, gap = 5 } = {}) {
    const k = K(T);
    for (let i = 0; i < count; i++) if ((i * 7 + n) % 5) car(k, pickOf(CARS, i * 3 + n), [(i - (count - 1) / 2) * gap, 0, 0]);
    k.box(count * gap + 2, 0.12, 9, '#6d7486', [0, 0.05, 0]);
    for (let i = 0; i <= count; i++) k.box(0.2, 0.14, 7, '#ffffff', [(i - count / 2) * gap, 0.07, 0]);
    return k.group();
  },
  bigbox(T, { text = 'BIG LOTTA STUFF', color = '#d9d2c3', trim = '#e63946', w = 34 } = {}) {
    const k = K(T);
    k.box(w, 10, 20, color, [0, 5, -4]).box(w + 0.6, 1.2, 20.6, trim, [0, 9.8, -4]).box(w * 0.42, 12, 3, trim, [0, 6, 6.2]).box(w * 0.3, 5, 0.3, '#bfe3f7', [0, 2.6, 7.8]);
    for (const x of [-w * 0.36, w * 0.36]) k.box(w * 0.18, 3, 0.3, '#bfe3f7', [x, 3, 6.1]);
    const g = k.group();
    g.add(at(label(T, text, w * 0.4, 3, '#ffffff', trim), 0, 9, 7.8));
    return g;
  },
  pylon(T, { text = 'EATS', color = '#e63946', h = 15 } = {}) {
    const g = K(T).box(0.9, h, 0.9, '#8a8fa0', [-1.6, h / 2, 0]).box(0.9, h, 0.9, '#8a8fa0', [1.6, h / 2, 0]).box(10.4, 5.4, 1, color, [0, h, 0]).group();
    g.add(at(label(T, text, 9.4, 4.2, '#ffffff', color, true), 0, h, 0.56), at(label(T, text, 9.4, 4.2, '#ffffff', color, true), 0, h, -0.56, Math.PI));
    return g;
  },
  gasstation(T, { text = 'GAS', color = '#2fbf71' } = {}) {
    const k = K(T);
    k.box(22, 1.4, 12, color, [0, 7, 0]).box(22.3, 0.5, 12.3, '#ffffff', [0, 6.6, 0]);
    for (const x of [-7, 7]) k.box(0.9, 6.4, 0.9, '#ffffff', [x, 3.2, 0]).box(1.4, 2.4, 2.4, '#e63946', [x, 1.3, 2.4]).box(1.4, 2.4, 2.4, '#e63946', [x, 1.3, -2.4]);
    k.box(14, 5, 7, '#f4efe4', [0, 2.5, -13]).box(12, 2.6, 0.3, '#bfe3f7', [0, 2.4, -9.4]);
    car(k, '#3a8fdc', [-3.6, 0, 1]);
    const g = k.group();
    g.add(at(label(T, text, 9, 1.3, color, '#ffffff', true), 0, 7.05, 6.1));
    return g;
  },
  // A drive-thru you can drive under. Opening faces +Z, road passes through the middle.
  drivethru(T, { text = 'BURGER BARN', w = 13 } = {}) {
    const k = K(T);
    k.box(w + 6, 1.2, 12, '#e63946', [0, 7.2, 0]).box(w + 6.4, 0.5, 12.4, '#ffd23f', [0, 6.5, 0]);
    for (const x of [-w / 2 - 2, w / 2 + 2]) for (const z of [-5, 5]) k.box(0.9, 6.6, 0.9, '#ffffff', [x, 3.3, z]);
    k.box(11, 8, 16, '#b5543f', [w / 2 + 8.5, 4, -2]).box(11.6, 1, 16.6, '#ffd23f', [w / 2 + 8.5, 8, -2]).box(0.3, 2.2, 3, '#fff6c9', [w / 2 + 2.9, 3.4, 0]);
    k.box(0.6, 5, 4.4, '#3d2a20', [-w / 2 - 2.4, 2.5, 9]);
    const g = k.group();
    g.add(at(label(T, text, w + 4, 2.4, '#ffd23f', '#e63946', true), 0, 9.2, 6), at(label(T, 'DRIVE THRU', w, 1.1, '#e63946', '#ffffff', true), 0, 7.2, 6.2));
    return g;
  },
  trafficlight(T, { w = 34 } = {}) {
    const k = K(T);
    k.box(0.7, 11, 0.7, '#6d7486', [-w / 2, 5.5, 0]).box(0.7, 11, 0.7, '#6d7486', [w / 2, 5.5, 0]).box(w, 0.4, 0.4, '#6d7486', [0, 10.8, 0]);
    const L = K(T);
    for (const x of [-w / 4, 0, w / 4]) { k.box(1.2, 3.2, 1, '#ffd23f', [x, 9.2, 0]); L.ball(0.42, '#5c1a1a', [x, 10.1, 0.45]).ball(0.42, '#5c4a1a', [x, 9.2, 0.45]).ball(0.46, '#3dff7a', [x, 8.3, 0.45]); }
    return k.group(L);
  },
  // Points the way into a shortcut. dir: 1 points right, -1 points left, as you drive at it.
  arrow(T, { dir = 1, h = 5.4 } = {}) {
    const k = K(T).box(0.5, h, 0.5, '#3d1a63', [-3.4, h / 2, -0.2]).box(0.5, h, 0.5, '#3d1a63', [3.4, h / 2, -0.2]);
    const L = K(T).box(10.4, 4.4, 0.4, '#3d1a63', [0, h, 0]).box(9.8, 3.8, 0.5, '#ffd23f', [0, h, 0]);
    for (const x of [-2.8, 0, 2.8]) L.box(2.4, 0.85, 0.3, '#e63946', [x, h + 0.75, 0.3], [0, 0, -dir * 0.72]).box(2.4, 0.85, 0.3, '#e63946', [x, h - 0.75, 0.3], [0, 0, dir * 0.72]);
    return k.group(L);
  },
  lamp(T, { h = 9, color = '#2b3a34', arm = false } = {}) {
    const k = K(T).tube(0.22, h, color, [0, h / 2, 0], [0, 0, 0], 0.16, 6);
    const L = K(T);
    if (arm) { k.box(0.25, 0.25, 4, color, [0, h, 2]); L.box(0.9, 0.35, 1.6, '#fff2b0', [0, h - 0.2, 3.8]); } else L.ball(0.75, '#fff2b0', [0, h + 0.5, 0]);
    return k.group(L);
  },
  // Downtown block with lit windows. night lights the windows.
  block(T, { text = '', color = '#9c5a44', floors = 4, w = 16, night = false, neon = '#ff4fa3', k: n = 0 } = {}) {
    const h = floors * 4 + 1;
    const k = K(T).box(w, h, 12, color, [0, h / 2, 0]).box(w + 0.8, 0.9, 12.8, '#e9e2d0', [0, h, 0]).box(w + 0.3, 0.5, 12.3, '#d8cdb4', [0, 4.6, 0]);
    const L = K(T);
    const cols = Math.floor(w / 3.4);
    for (let f = 1; f < floors; f++) for (let c = 0; c < cols; c++) {
      const lit = night && (f * 5 + c * 3 + n) % 3;
      (lit ? L : k).box(1.7, 2.2, 0.2, lit ? '#ffe28a' : night ? '#27304d' : '#a9d3e8', [(c - (cols - 1) / 2) * 3.3, f * 4 + 2.6, 6.05]);
    }
    (night ? L : k).box(w * 0.34, 3, 0.2, night ? '#ffd98a' : '#bfe3f7', [-w * 0.27, 2, 6.05]).box(w * 0.34, 3, 0.2, night ? '#ffd98a' : '#bfe3f7', [w * 0.27, 2, 6.05]);
    for (let i = 0; i < 8; i++) k.box(w / 8.4, 0.18, 2, i % 2 ? pickOf(CROWD, n) : '#ffffff', [(i - 3.5) * (w / 8), 4, 7], [0.35, 0, 0]);
    const g = k.group(L);
    if (text) {
      g.add(at(label(T, text, w * 0.86, 2.2, night ? '#150b26' : '#3d1a63', night ? neon : '#ffd23f', night), 0, 6, 6.5));
      if (night) { const s = at(label(T, text, 7, 1.8, '#150b26', neon, true), w / 2 + 0.2, h * 0.62, 8.2); s.rotation.set(0, Math.PI / 2, Math.PI / 2); g.add(s); }
    }
    return g;
  },
  cityhall(T, { night = true } = {}) {
    const k = K(T).box(44, 18, 16, '#d9d0bd', [0, 9, 0]).box(46, 1.4, 18, '#f3ecdc', [0, 18, 0]).box(16, 5, 18, '#f3ecdc', [0, 2.5, 6]);
    const L = K(T);
    for (let i = -3; i <= 3; i++) k.tube(0.8, 13, '#ffffff', [i * 2.5, 9.5, 13], [0, 0, 0], 0.7, 8);
    k.roof(20, 5, 8, '#f3ecdc', [0, 16, 12]).box(12, 9, 10, '#d9d0bd', [0, 23, 0]).ball(6, '#3f9a7a', [0, 28, 0], [1, 0.9, 1]).tube(0.3, 7, '#ffd23f', [0, 36, 0]);
    for (const x of [-18, -14, 14, 18]) for (const y of [5, 11]) (night ? L : k).box(2.2, 3.6, 0.2, night ? '#ffe28a' : '#a9d3e8', [x, y, 8.1]);
    (night ? L : k).ball(1.6, '#fff6d5', [0, 23, 5.2], [1, 1, 0.2]);
    const g = k.group(L);
    g.add(at(label(T, 'CITY HALL', 14, 2.2, '#f3ecdc', '#3d1a63'), 0, 15.6, 16.4));
    return g;
  },
  marquee(T, { text = 'THE CIVIC', sub = 'TONIGHT: KARTS' } = {}) {
    const k = K(T).box(20, 15, 12, '#7a2f3f', [0, 7.5, 0]).box(16, 3.4, 6, '#ffffff', [0, 6, 8]);
    const L = K(T);
    for (let i = 0; i < 11; i++) L.ball(0.28, i % 2 ? '#ffd23f' : '#ff4fa3', [-7.5 + i * 1.5, 7.9, 11.1]).ball(0.28, i % 2 ? '#ff4fa3' : '#ffd23f', [-7.5 + i * 1.5, 4.2, 11.1]);
    L.box(3.4, 12, 1.2, '#ff4fa3', [0, 15, 7]).box(2.6, 11, 1.4, '#ffd23f', [0, 15, 7]);
    const g = k.group(L);
    g.add(at(label(T, text, 14, 1.9, '#ffffff', '#c0204f', true), 0, 6.8, 11.06), at(label(T, sub, 14, 1.2, '#ffffff', '#20132e', true), 0, 5.2, 11.06));
    return g;
  },
  arch(T, { text = 'DOWNTOWN', w = 40, h = 13, color = '#8e44ad', glow = true } = {}) {
    const k = K(T).box(1.6, h, 1.6, color, [-w / 2, h / 2, 0]).box(1.6, h, 1.6, color, [w / 2, h / 2, 0]).box(w + 2, 1, 1.2, color, [0, h, 0]);
    const g = k.group();
    g.add(at(label(T, text, w * 0.6, 4, '#20132e', '#ffd23f', glow), 0, h + 2.6, 0.2), at(label(T, text, w * 0.6, 4, '#20132e', '#ffd23f', glow), 0, h + 2.6, -0.2, Math.PI));
    return g;
  },

  // ----- campus -----
  belltower(T) {
    const k = K(T).box(6, 34, 6, '#c98a68', [0, 17, 0]).box(8, 1, 8, '#f1e9d8', [0, 34, 0]);
    for (const x of [-2.6, 2.6]) for (const z of [-2.6, 2.6]) k.box(1, 9, 1, '#f1e9d8', [x, 39, z]);
    k.box(8, 1, 8, '#f1e9d8', [0, 43.6, 0]).cone(5.4, 7, '#5f8a7a', [0, 47.5, 0], [0, Math.PI / 4, 0], 4);
    for (const y of [8, 16, 24]) k.box(1.4, 4, 6.2, '#7a4c38', [0, y, 0]);
    const g = k.group();
    const bell = K(T).cone(2, 3, '#e8b93c', [0, -1.6, 0], [0, 0, 0], 12).tube(2.1, 0.5, '#c9942a', [0, -3.1, 0], [0, 0, 0], 2.1, 12).ball(0.5, '#6d5320', [0, -3.5, 0]).group();
    bell.position.y = 42.4;
    g.add(bell);
    let t = 0;
    g.userData.bell = bell;
    g.userData.tick = (dt, track) => { t += dt; bell.rotation.z = track && track.lapNow >= (track.laps || 3) ? Math.sin(t * 4.4) * 0.7 : Math.sin(t) * 0.05; };
    return g;
  },
  // A winged bronze lady with open arms in front of five columns. Everybody calls her Benny.
  benny(T) {
    const k = K(T);
    for (let i = -2; i <= 2; i++) k.tube(0.9, 15, '#f1e9d8', [i * 6, 8.5, -5], [0, 0, 0], 0.8, 10).box(2.6, 1, 2.6, '#f1e9d8', [i * 6, 1, -5]).box(2.6, 1, 2.6, '#f1e9d8', [i * 6, 16.3, -5]);
    k.box(29, 2, 3, '#f1e9d8', [0, 17.8, -5]).box(32, 0.8, 12, '#d9d0bd', [0, 0.4, -2]);
    const b = '#5f8a6a';
    k.box(4, 3, 4, '#d9d0bd', [0, 2.2, 1]).cone(1.7, 6, b, [0, 6.5, 1], [0, 0, 0], 9).ball(0.95, b, [0, 9.4, 1], [1, 1.2, 0.8]).ball(0.6, b, [0, 11, 1.1]);
    for (const s of [-1, 1]) k.box(2.6, 0.45, 0.45, b, [s * 1.7, 9.5, 1.9], [0, s * -0.5, s * 0.25]).box(4.2, 2.6, 0.25, b, [s * 2.6, 10.6, 0.2], [0, s * 0.3, s * 0.65]).box(3.2, 1.6, 0.25, '#6fa07c', [s * 3.2, 9.6, 0.1], [0, s * 0.3, s * 0.35]);
    return k.group();
  },
  dorm(T, { text = '', w = 30, color = '#b8674d' } = {}) {
    const k = K(T).box(w, 15, 10, color, [0, 7.5, 0]).box(w + 1, 1, 11, '#f1e9d8', [0, 15.2, 0]).box(6, 18, 12, '#d9b796', [0, 9, 0]);
    for (const y of [3.4, 7.4, 11.4]) for (let x = -w / 2 + 2.4; x < w / 2 - 1; x += 3.6) if (Math.abs(x) > 3.4) k.box(1.8, 2.1, 0.2, '#cfe8f5', [x, y, 5.05]);
    k.box(3, 4, 0.2, '#3d2a20', [0, 2, 6.1]);
    const g = k.group();
    if (text) g.add(at(label(T, text, 12, 1.8, '#f1e9d8', '#8f1f2d'), 0, 15.9, 6.2));
    return g;
  },
  crowd(T, { n = 9, w = 12, k: s = 0 } = {}) {
    const k = K(T);
    for (let i = 0; i < n; i++) person(k, (i / (n - 1) - 0.5) * w, ((i * 37 + s) % 5) * 0.5, pickOf(CROWD, i * 3 + s), { skin: pickOf(['#f1c9a5', '#8d5a3b', '#e0ac7e'], i + s), s: 1.05 });
    const g = k.group();
    let t = s;
    g.userData.tick = (dt) => { t += dt; g.children[0].position.y = Math.abs(Math.sin(t * 5)) * 0.25; };
    return g;
  },
  fountain(T) {
    const k = K(T).tube(6, 1.4, '#d9d0bd', [0, 0.7, 0], [0, 0, 0], 6, 18).tube(5.3, 0.3, '#4fb7e8', [0, 1.35, 0], [0, 0, 0], 5.3, 18).tube(0.8, 4, '#d9d0bd', [0, 2.6, 0]).tube(1.2, 0.5, '#d9d0bd', [0, 4.6, 0], [0, 0, 0], 2.4, 12);
    const g = k.group();
    const w = K(T).cone(1.4, 4, '#d8f3ff', [0, 6.4, 0], [Math.PI, 0, 0], 8).group();
    g.add(w);
    let t = 0;
    g.userData.tick = (dt) => { t += dt; w.scale.y = 1 + Math.sin(t * 7) * 0.12; };
    return g;
  },

  // ----- water and woods -----
  umbrella(T, { color = '#e63946' } = {}) {
    const k = K(T).tube(0.12, 4.4, '#ffffff', [0, 2.2, 0], [0, 0, 0.12], 0.12, 5);
    k.cone(2.9, 1.5, color, [-0.3, 4.6, 0], [0, 0, 0.12], 8).box(3, 0.15, 1.3, '#ffffff', [2.2, 0.3, 0.8]).box(1.2, 0.15, 1.3, '#ffffff', [0.4, 0.7, 0.8], [0, 0, -0.7]);
    return person(k, 3.2, -1.6, '#ff9f1c', { pants: '#3a8fdc' }).group();
  },
  lifeguard(T) {
    const k = K(T);
    for (const x of [-1.4, 1.4]) for (const z of [-1.2, 1.2]) k.box(0.3, 5, 0.3, '#ffffff', [x, 2.5, z], [z * -0.06, 0, x * 0.06]);
    k.box(3, 0.3, 2.6, '#ffffff', [0, 5, 0]).box(3, 2, 0.3, '#e63946', [0, 6, -1.2]).box(4.4, 0.3, 3.6, '#e63946', [0, 9, 0]).box(0.2, 4, 0.2, '#ffffff', [-1.5, 7, -1.2]).box(0.2, 4, 0.2, '#ffffff', [1.5, 7, -1.2]);
    return person(k, 0, 0, '#e63946', { y: 4.6, pants: '#e63946' }).group();
  },
  dock(T) {
    const k = K(T).box(4, 0.4, 22, '#b9794a', [0, 0.8, 0]);
    for (const z of [-10, -3, 4, 10]) for (const x of [-1.8, 1.8]) k.tube(0.3, 4, '#7a4b24', [x, -0.4, z], [0, 0, 0], 0.3, 6);
    return k.group();
  },
  cabin(T, { color = '#9a6a3e' } = {}) {
    const k = K(T);
    for (let y = 0; y < 5; y++) k.box(11, 0.95, 8, y % 2 ? color : '#84572f', [0, 0.6 + y, 0]);
    k.roof(13, 4, 10, '#4f6b3a', [0, 5.4, 0]).box(2, 3.4, 0.2, '#5a2f1a', [0, 1.8, 4.1]).box(1.8, 1.6, 0.2, '#fff6c9', [-3.4, 3, 4.1]).box(1.8, 1.6, 0.2, '#fff6c9', [3.4, 3, 4.1]).box(1.4, 5, 1.4, '#9aa0ac', [4, 8, -1]);
    return k.group();
  },
  depot(T, { text = 'WYSOR ST DEPOT' } = {}) {
    const k = K(T).box(30, 7, 11, '#a84a37', [0, 3.5, 0]).box(30.4, 0.7, 11.4, '#f1e9d8', [0, 3, 0]).roof(38, 5, 19, '#4a6b5a', [0, 7, 0]).box(5, 5, 12.4, '#a84a37', [0, 8, 0]).roof(6.5, 3, 14, '#4a6b5a', [0, 10.5, 0]);
    for (const x of [-11, -7, 7, 11]) k.box(2.2, 3.4, 0.2, '#cfe8f5', [x, 4, 5.6]);
    for (const x of [-16, -9, 9, 16]) k.box(0.5, 7, 0.5, '#f1e9d8', [x, 3.5, 8.6]);
    k.box(3.6, 4.6, 0.2, '#5a2f1a', [0, 2.3, 5.7]).box(5, 0.4, 1.4, '#7a4b24', [-9, 1.2, 7.4]).box(5, 0.4, 1.4, '#7a4b24', [9, 1.2, 7.4]);
    person(k, -8, 7.6, '#3a8fdc', { y: 0.9, s: 0.9 });
    const g = k.group();
    g.add(at(label(T, text, 14, 1.8, '#f1e9d8', '#7a2f1f'), 0, 8.4, 6.3));
    return g;
  },
  truss(T, { w = 26, len = 30, color = '#7a8a9a', h = 11 } = {}) {
    const k = K(T);
    for (const x of [-w / 2, w / 2]) {
      k.box(0.8, 0.8, len, color, [x, h, 0]).box(0.8, 0.8, len, color, [x, 0.8, 0]);
      for (let i = 0; i <= 3; i++) k.box(0.7, h, 0.7, color, [x, h / 2, -len / 2 + (i * len) / 3]);
      for (let i = 0; i < 3; i++) k.box(0.5, Math.hypot(h, len / 3), 0.5, color, [x, h / 2, -len / 2 + ((i + 0.5) * len) / 3], [(i % 2 ? 1 : -1) * Math.atan(len / 3 / h), 0, 0]);
    }
    for (let i = 0; i <= 3; i++) k.box(w, 0.7, 0.7, color, [0, h, -len / 2 + (i * len) / 3]);
    return k.group();
  },
  graffiti(T, { w = 34 } = {}) {
    // A stone railroad bridge over the path, painted end to end.
    const k = K(T).box(w + 30, 5, 9, '#8a7d73', [0, 12.5, 0]).box(8, 12, 9, '#8a7d73', [-w / 2 - 4, 6, 0]).box(8, 12, 9, '#8a7d73', [w / 2 + 4, 6, 0]).box(w + 30, 0.6, 3, '#4a4a58', [0, 15.3, 0]);
    const tags = ['#ff4fa3', '#3dff7a', '#ffd23f', '#3ac8ff', '#ff7a1a', '#b66cff'];
    for (let i = 0; i < 26; i++) for (const z of [-4.55, 4.55]) k.box(1.5 + (i % 4), 1 + ((i * 3) % 4), 0.1, tags[(i + (z > 0 ? 0 : 3)) % 6], [-w / 2 - 6 + ((i * 7.3) % (w + 12)), 11 + ((i * 1.7) % 3), z], [0, 0, ((i % 5) - 2) * 0.12]);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) k.box(2 + (i % 2), 1.6, 0.1, tags[(i + s + 6) % 6], [s * (w / 2 + 4) + ((i % 3) - 1) * 2.2, 1.6 + i * 1, 4.55], [0, 0, (i % 3) * 0.2 - 0.2]);
    const g = k.group();
    g.add(at(label(T, 'MUNCIE 4EVER', 20, 3.6, '#8a7d73', '#ff4fa3'), 0, 12.5, 4.7), at(label(T, 'FIX THE POTHOLES', 20, 3.2, '#8a7d73', '#3dff7a'), 0, 12.5, -4.7, Math.PI));
    return g;
  },
  // The long version: a railroad bridge across a whole valley, painted by everybody. Runs along z.
  viaduct(T, { len = 400, h = 24 } = {}) {
    const k = K(T).box(8, 4, len, '#8a7d73', [0, h - 2, 0]).box(0.6, 1.4, len, '#4a4a58', [-3.8, h + 0.5, 0]).box(0.6, 1.4, len, '#4a4a58', [3.8, h + 0.5, 0]);
    const tags = ['#ff4fa3', '#3dff7a', '#ffd23f', '#3ac8ff', '#ff7a1a', '#b66cff'];
    // Piers stand clear of both roads and both trails.
    for (const z of [len * 0.47, len * 0.235, len * 0.045, -len * 0.045, -len * 0.21, -len * 0.4]) {
      k.box(7, h + 6, 7, '#8a7d73', [0, h / 2 - 5, z]);
      for (let i = 0; i < 10; i++) for (const s of [-1, 1]) k.box(0.1, 1.6, 2 + (i % 3), tags[(i + (s > 0 ? 2 : 0)) % 6], [s * 3.56, 2 + i * 1.7, z + ((i % 3) - 1) * 1.6], [(i % 3) * 0.2 - 0.2, 0, 0]);
    }
    for (let i = 0; i < len / 5; i++) for (const s of [-1, 1]) k.box(0.1, 1.2 + (i % 3) * 0.7, 2 + (i % 4), tags[(i * 5 + (s > 0 ? 0 : 3)) % 6], [s * 4.06, h - 2 + ((i % 3) - 1) * 0.6, -len / 2 + 3 + i * 5], [((i % 5) - 2) * 0.12, 0, 0]);
    const g = k.group();
    const words = ['MUNCIE 4EVER', 'FIX THE POTHOLES', 'HIPPO WUZ HERE', 'GO HOME BUBBA'];
    words.forEach((w, i) => { for (const s of [-1, 1]) g.add(at(label(T, w, 26, 3.4, '#8a7d73', tags[i]), s * 4.2, h - 2, len * (0.36 - i * 0.24), s * Math.PI / 2)); });
    return g;
  },
  // Flat rails across the road, ties and all. Lies along x.
  rails(T, { len = 260 } = {}) {
    const k = K(T);
    for (let x = -len / 2; x < len / 2; x += 3) if (Math.abs(x) > 15) k.box(0.9, 0.24, 5, '#5a4030', [x, 0.1, 0]);
    for (const z of [-1.5, 1.5]) k.box(len, 0.3, 0.3, '#c9ced8', [0, 0.24, z]);
    k.box(30, 0.16, 5.4, '#6b5b4b', [0, 0.1, 0]);
    return k.group();
  },
  crossing(T) {
    const k = K(T).box(0.5, 8, 0.5, '#ffffff', [0, 4, 0]).box(5, 0.8, 0.2, '#ffffff', [0, 8, 0.3], [0, 0, 0.7]).box(5, 0.8, 0.2, '#ffffff', [0, 8, 0.32], [0, 0, -0.7]).box(3.4, 0.4, 0.4, '#1b1b22', [0, 5.6, 0.3]);
    const a = K(T).ball(0.7, '#ff2a2a', [-1.3, 5.6, 0.6]).mesh(true);
    const b = K(T).ball(0.7, '#ff2a2a', [1.3, 5.6, 0.6]).mesh(true);
    const g = k.group();
    g.add(a, b);
    let t = 0;
    g.userData.tick = (dt, track) => { t += dt; const on = track?.race?.movers?.bell; a.visible = on && t % 0.8 < 0.4; b.visible = on && t % 0.8 >= 0.4; };
    return g;
  },

  // ----- farm -----
  silo(T) { return K(T).tube(4, 20, '#c9ced8', [0, 10, 0], [0, 0, 0], 4, 12).ball(4, '#e63946', [0, 20, 0], [1, 0.7, 1]).box(0.4, 18, 0.6, '#6d7486', [0, 9, 4]).group(); },
  scarecrow(T) {
    const k = K(T).box(0.25, 5, 0.25, '#7a4b24', [0, 2.5, 0]).box(4.4, 0.25, 0.25, '#7a4b24', [0, 4, 0]).box(1.5, 1.9, 0.7, '#c0392b', [0, 3.4, 0.1]).box(1.5, 0.6, 0.6, '#c0392b', [-1.4, 4, 0.1]).box(1.5, 0.6, 0.6, '#c0392b', [1.4, 4, 0.1]).ball(0.7, '#e8c98a', [0, 5.3, 0.1]);
    k.tube(1.1, 0.15, '#5a4030', [0, 5.8, 0.1]).cone(0.7, 1.2, '#5a4030', [0, 6.4, 0.1]).box(0.7, 1.8, 0.6, '#34405c', [-0.4, 1.6, 0.1]).box(0.7, 1.8, 0.6, '#34405c', [0.4, 1.6, 0.1]);
    return k.group();
  },
  pumpkins(T) {
    const k = K(T);
    const L = K(T);
    for (const [x, z, r] of [[-2, 0, 1.1], [0, 0.5, 1.4], [2.2, 0, 1], [0.6, -1.6, 0.9], [-1.2, 1.8, 0.7]]) k.ball(r, '#ff7a1a', [x, r * 0.75, z], [1, 0.8, 1]).tube(0.14, 0.5, '#4f6b3a', [x, r * 1.6, z]);
    L.box(0.35, 0.35, 0.1, '#ffe28a', [-0.45, 1.4, 1.82]).box(0.35, 0.35, 0.1, '#ffe28a', [0.45, 1.4, 1.82]).box(1.1, 0.25, 0.1, '#ffe28a', [0, 0.8, 1.86]);
    return k.group(L);
  },
  cropcircle(T) {
    const g = new T.Group();
    for (const [r, x] of [[14, 0], [8, 0], [4, 26], [2, 34]]) { const m = new T.Mesh(new T.RingGeometry(r - 1.6, r, 30), new T.MeshBasicMaterial({ color: 0xd9c069, side: T.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.8, 0); g.add(m); }
    return g;
  },

  // ----- the mall -----
  storefront(T, { text = 'PRETZEL HUT', color = '#8e44ad', w = 20, k: n = 0 } = {}) {
    const k = K(T).box(w, 13, 3, '#efe6d6', [0, 6.5, -2]).box(w * 0.9, 1.9, 0.6, color, [0, 9.2, -0.4]);
    const L = K(T).box(w * 0.36, 6.4, 0.2, pickOf(['#fff2c4', '#ffe3ef', '#dff6ff'], n), [-w * 0.27, 3.5, -0.4]).box(w * 0.36, 6.4, 0.2, pickOf(['#fff2c4', '#ffe3ef', '#dff6ff'], n), [w * 0.27, 3.5, -0.4]);
    for (let i = 0; i < 6; i++) k.box(0.8, 1.8 + (i % 3) * 0.8, 0.3, pickOf(CROWD, i + n), [-w * 0.42 + (i + (i > 2 ? 2.2 : 0)) * w * 0.11, 1.6, -0.2]);
    const g = k.group(L);
    g.add(at(label(T, text, w * 0.8, 1.6, color, '#ffffff', true), 0, 9.2, -0.05));
    return g;
  },
  ruin(T, { k: n = 0, w = 20 } = {}) {
    const k = K(T);
    for (let i = 0; i < 6; i++) { const h = 2 + ((i * 5 + n * 3) % 7) * 1.4; k.box(w / 6, h, 2.4, i % 2 ? '#d5cbbb' : '#b5543f', [(i - 2.5) * (w / 6), h / 2, -2]).box(0.12, 2.2, 0.12, '#6d3d2a', [(i - 2.5) * (w / 6), h + 1, -2], [0.2, 0, 0.3]); }
    for (let i = 0; i < 8; i++) k.box(1 + (i % 3), 0.9, 1.2, i % 2 ? '#a39a8e' : '#c9c1b5', [(i - 3.5) * (w / 8), 0.5, 1 + (i % 2)], [i, i * 2, 0]);
    return k.group();
  },
  rubble(T) {
    const k = K(T);
    for (let i = 0; i < 22; i++) { const a = i * 2.4; const r = (i % 5) * 1.1; k.box(1 + (i % 3) * 0.8, 1, 1.4, pickOf(['#a39a8e', '#c9c1b5', '#b5543f', '#8b8176'], i), [Math.cos(a) * r, 0.4 + (5 - (i % 5)) * 0.45, Math.sin(a) * r], [i, a, i * 0.7]); }
    return k.group();
  },
  crane(T) {
    const k = K(T).box(8, 3, 10, '#ffb020', [0, 3, 0]).box(9, 1.8, 11, '#2b2b33', [0, 1, 0]).box(3, 3, 3, '#bfe3f7', [-2, 6, 3]);
    k.box(1.4, 38, 1.4, '#ffb020', [0, 20, 13], [0.78, 0, 0]).box(0.2, 14, 0.2, '#2b2b33', [0, 26, 27]);
    return k.group();
  },
  planter(T) { return K(T).box(8, 1.4, 3, '#b9794a', [0, 0.7, 0]).ball(1.5, '#3fbf57', [-2.4, 2.3, 0]).ball(1.9, '#2b9a43', [0, 2.7, 0]).ball(1.5, '#3fbf57', [2.4, 2.3, 0]).ball(0.4, '#ff4fa3', [-1, 3.6, 0.9]).ball(0.4, '#ffd23f', [1.4, 3.4, 1]).group(); },
  sign(T, { text = 'SALE', color = '#e63946', w = 10, h = 3, y = 6 } = {}) {
    const g = K(T).box(0.4, y, 0.4, '#6d7486', [-w * 0.35, y / 2, -0.2]).box(0.4, y, 0.4, '#6d7486', [w * 0.35, y / 2, -0.2]).group();
    g.add(at(label(T, text, w, h, color, '#ffffff'), 0, y, 0), at(label(T, text, w, h, color, '#ffffff'), 0, y, -0.45, Math.PI));
    return g;
  },

  // ----- shedtown -----
  shed(T, { color = '#7a9a6a' } = {}) { return K(T).box(6, 4.4, 5, color, [0, 2.2, 0]).roof(7, 2.2, 6.2, '#6a4a3c', [0, 4.4, 0]).box(2.4, 3.2, 0.2, '#5a4030', [0, 1.6, 2.6]).box(0.2, 4, 0.2, '#8a8fa0', [3.4, 2, 2.2], [0, 0, 0.3]).group(); },
  liftedtruck(T, { color = '#e63946' } = {}) {
    const k = K(T).box(3.6, 1.6, 8, color, [0, 3.6, 0]).box(3.3, 1.5, 2.8, '#253248', [0, 5, 0.6]).box(3.2, 0.2, 2.4, color, [0, 5.8, 0.6]).box(3.2, 0.9, 0.2, '#c9ced8', [0, 3.4, 4.1]).box(0.25, 3.4, 0.25, '#ffffff', [1.5, 6, -3.6]).box(2.2, 1.3, 0.1, '#ff9f1c', [0.3, 7, -3.6]);
    for (const x of [-1.9, 1.9]) for (const z of [-2.6, 2.6]) k.tube(1.6, 1.3, '#1b1b22', [x, 1.6, z], [0, 0, Math.PI / 2], 1.6, 10).tube(0.7, 1.4, '#c9ced8', [x, 1.6, z], [0, 0, Math.PI / 2], 0.7, 8);
    return k.group();
  },
  clothesline(T) {
    const k = K(T).box(0.3, 5, 0.3, '#8a8fa0', [-6, 2.5, 0]).box(0.3, 5, 0.3, '#8a8fa0', [6, 2.5, 0]).box(12, 0.08, 0.08, '#ffffff', [0, 4.8, 0]);
    for (let i = 0; i < 6; i++) k.box(1.4, 1.4 + (i % 3) * 0.5, 0.1, pickOf(CROWD, i), [-4.8 + i * 1.9, 4.1 - (i % 3) * 0.25, 0]);
    return k.group();
  },
  couch(T) { return K(T).box(6, 1.2, 2.4, '#8a6a4a', [0, 1, 0]).box(6, 2.4, 0.8, '#7a5a3c', [0, 1.8, -1.1]).box(0.8, 1.8, 2.4, '#7a5a3c', [-2.9, 1.4, 0]).box(0.8, 1.8, 2.4, '#7a5a3c', [2.9, 1.4, 0]).group(); },
  trampoline(T) { const k = K(T).tube(4, 0.3, '#2b2b33', [0, 2, 0], [0, 0, 0], 4, 16); for (let i = 0; i < 6; i++) k.box(0.2, 2, 0.2, '#8a8fa0', [Math.cos(i) * 3.8, 1, Math.sin(i) * 3.8]); return person(k, 0, 0, '#ff9f1c', { y: 3.4, s: 0.7 }).group(); },
  pool(T) { return K(T).tube(5, 2, '#3a8fdc', [0, 1, 0], [0, 0, 0], 5, 16).tube(4.7, 0.2, '#8fe0ff', [0, 1.95, 0], [0, 0, 0], 4.7, 16).group(); },
  fence(T, { w = 16, color = '#b9794a' } = {}) { const k = K(T); for (let x = -w / 2; x < w / 2; x += 1.1) k.box(0.95, 3.6 + ((x * 7) % 3) * 0.1, 0.2, (Math.round(x) & 3) ? color : '#a8683c', [x + 0.5, 1.8, 0]); return k.group(); },

  // ----- rail yard and factory -----
  boxcars(T, { n = 3, color = '#a84a37', k: s = 0 } = {}) { const g = new T.Group(); for (let i = 0; i < n; i++) g.add(at(railcar(T, { k: i + s, color: pickOf([color, '#4a6b8a', '#6b7f3a', '#8a5a34'], i + s) }), (i - (n - 1) / 2) * 15, 0, 0, Math.PI / 2)); return g; },
  elevator(T) {
    const k = K(T);
    for (let i = 0; i < 5; i++) k.tube(5, 34, i % 2 ? '#e3ddcf' : '#d5cdbb', [(i - 2) * 9.4, 17, 0], [0, 0, 0], 5, 12);
    k.box(48, 6, 9, '#c9c1ad', [0, 37, 0]).box(8, 48, 9, '#d5cdbb', [28, 24, 0]);
    const g = k.group();
    g.add(at(label(T, 'MUNCIE GRAIN CO', 34, 5, '#d5cdbb', '#7a2f1f'), 0, 28, 5.2));
    return g;
  },
  containers(T, { k: s = 0 } = {}) { const k = K(T); for (let i = 0; i < 5; i++) k.box(12, 4, 5, pickOf(['#e63946', '#3a8fdc', '#ff9f1c', '#2fbf71', '#8e9aae'], i + s), [(i % 2) * 13 - 6, 2 + Math.floor(i / 2) * 4.05, (i % 3) * 0.4]); return k.group(); },
  furnace(T) {
    const k = K(T).box(14, 13, 10, '#5a5462', [0, 6.5, 0]).tube(2, 18, '#6d6675', [4, 20, -1]).box(15, 1, 11, '#7d7788', [0, 13, 0]);
    const L = K(T).box(7, 5, 0.3, '#ff8a1a', [0, 3.6, 5.1]).box(5, 3.4, 0.4, '#ffe28a', [0, 3.2, 5.15]);
    return k.group(L);
  },
  wallgear(T, { r = 9, color = '#8b95a8', speed = 0.5 } = {}) {
    const g = new T.Group();
    const w = gearWheel(T, r, 2, color, 14);
    w.rotation.x = Math.PI / 2;
    const spin = new T.Group();
    spin.add(w);
    spin.position.y = r + 2;
    g.add(spin);
    g.userData.tick = (dt) => { spin.rotation.z += dt * speed; };
    return g;
  },
  biggear(T, { r = 60, color = '#8b95a8', speed = 0.12 } = {}) {
    const g = new T.Group();
    const w = gearWheel(T, r, 4, color, 52);
    w.position.y = -2.2;
    g.add(w);
    g.userData.tick = (dt) => { w.rotation.y -= dt * speed; };
    return g;
  },
  press(T, { w = 24 } = {}) {
    const k = K(T).box(4, 19, 6, '#5a6072', [-w / 2 - 2, 9.5, 0]).box(4, 19, 6, '#5a6072', [w / 2 + 2, 9.5, 0]).box(w + 9, 5, 8, '#ffb020', [0, 20.5, 0]);
    for (let i = 0; i < 8; i++) k.box(1.6, 5.1, 8.1, '#2b2b33', [-w / 2 - 2 + i * (w + 4) / 7, 20.5, 0], [0, 0, 0.5]);
    return k.group();
  },
  pipes(T) { const k = K(T); for (let i = 0; i < 4; i++) k.tube(0.9, 30, pickOf(['#b5543f', '#8b95a8', '#c9942a', '#5f8a7a'], i), [0, 4 + i * 2.4, 0], [0, 0, Math.PI / 2], 0.9, 8); for (const x of [-12, 0, 12]) k.box(1, 13, 1.4, '#5a6072', [x, 6.5, -1]); return k.group(); },
  crates(T) { const k = K(T); for (const [x, y, z] of [[-2, 1.5, 0], [1.4, 1.5, 0.4], [-0.4, 4.4, 0.1], [4.6, 1.5, -0.3]]) k.box(3, 3, 3, '#b9794a', [x, y, z]).box(3.1, 0.4, 3.1, '#8a5a34', [x, y, z]); return k.group(); },

  // ----- flying field -----
  hangar(T, { text = 'MODEL FLYERS' } = {}) {
    const k = K(T);
    k.add(new T.CylinderGeometry(13, 13, 24, 18, 1, false, 0, Math.PI), '#9fb4c9', [0, 0, 0], [Math.PI / 2, 0, Math.PI / 2 - Math.PI / 2], [1, 1, 0.8]);
    k.box(18, 8, 0.4, '#5a6b80', [0, 4, 12.1]);
    const g = k.group();
    g.add(at(label(T, text, 14, 2, '#ffffff', '#c0204f'), 0, 9.3, 12.4));
    return g;
  },
  windsock(T) { const k = K(T).tube(0.2, 9, '#ffffff', [0, 4.5, 0]); for (let i = 0; i < 4; i++) k.tube(0.95 - i * 0.16, 1.5, i % 2 ? '#ffffff' : '#ff7a1a', [0.9 + i * 1.5, 8.6 - i * 0.25, 0], [0, 0, -Math.PI / 2 - 0.15], 0.82 - i * 0.16, 8); return k.group(); },
  runwaylights(T) { const L = K(T); for (let i = 0; i < 6; i++) L.ball(0.45, i % 2 ? '#ffd23f' : '#ffffff', [0, 0.6, (i - 2.5) * 5]); return K(T).box(0.2, 0.1, 0.2, '#fff').group(L); },
  bigmodel(T, o = {}) { const g = new T.Group(); const p = plane(T, o); p.position.y = 2.6; p.scale.setScalar(1.5); g.add(p); return g; },

  // ----- giants -----
  // top: true leaves off the legs, for a giant whose boots are doing the stomping.
  bunyan(T, { top = false } = {}) { return giant(T, 'bunyan', top); },
  tinman(T, { top = false } = {}) { return giant(T, 'tin', top); },
  devil(T) {
    const r = '#d11f2a';
    const k = K(T).box(4, 5, 2.6, '#1a1a22', [0, 6, 0]).box(1.6, 4, 1.8, '#1a1a22', [-1.1, 2, 0]).box(1.6, 4, 1.8, '#1a1a22', [1.1, 2, 0]).box(1.2, 4.4, 1.3, r, [-2.7, 6.4, 0.4], [-0.3, 0, -0.2]).box(1.2, 4.4, 1.3, r, [2.7, 6.4, 0.4], [-0.6, 0, 0.3]).ball(1.7, r, [0, 10, 0]).cone(0.5, 2, '#f1e4c8', [-1.1, 11.9, 0], [0, 0, 0.4]).cone(0.5, 2, '#f1e4c8', [1.1, 11.9, 0], [0, 0, -0.4]).box(1.4, 0.3, 0.2, '#ffffff', [0, 9.3, 1.6]);
    k.box(0.3, 12, 0.3, '#ffb020', [3.6, 6, 1.6]).box(2, 0.3, 0.3, '#ffb020', [3.6, 12, 1.6]);
    for (const x of [2.7, 3.6, 4.5]) k.cone(0.25, 1.4, '#ffb020', [x, 12.8, 1.6]);
    const L = K(T).ball(0.32, '#ffe34a', [-0.6, 10.3, 1.5]).ball(0.32, '#ffe34a', [0.6, 10.3, 1.5]);
    for (let i = 0; i < 9; i++) L.cone(0.9, 2.4 + (i % 3), i % 2 ? '#ff8a1a' : '#ffd23f', [Math.cos(i * 0.7) * 4.4, 1.3, Math.sin(i * 0.7) * 4.4], [0, i, 0], 5);
    return k.group(L);
  },
  pines(T) { const k = K(T); for (const [x, z, s] of [[-5, 0, 1], [0, -2, 1.4], [5, 0.6, 0.9]]) for (let i = 0; i < 3; i++) k.cone((3.4 - i * 0.8) * s, 5 * s, i % 2 ? '#2f7a48' : '#25663b', [x, (3.4 + i * 3) * s, z], [0, i, 0], 7); return k.group(); },
  roadhouse(T, { text = 'TIMBERS' } = {}) {
    const k = K(T);
    for (let y = 0; y < 6; y++) k.box(24, 1.05, 12, y % 2 ? '#8a5a34' : '#77492a', [0, 0.6 + y, 0]);
    k.roof(27, 5, 15, '#4a3a34', [0, 6.6, 0]).box(3, 4, 0.2, '#e63946', [0, 2, 6.2]);
    const g = k.group(K(T).box(5, 2, 0.2, '#ff7ab0', [-7, 3.6, 6.15]).box(5, 2, 0.2, '#6fe0ff', [7, 3.6, 6.15]));
    g.add(at(label(T, text, 14, 2.4, '#20132e', '#ffb020', true), 0, 9, 7.2));
    return g;
  },

  // ----- the boulevard -----
  mansion(T, { color = '#d9c7a4', k: s = 0 } = {}) {
    const k = K(T).box(26, 13, 13, color, [0, 6.5, 0]).box(9, 15, 15, color, [-8, 7.5, 1]).roof(28, 6, 15, '#5d4b57', [0, 13, 0]).roof(11, 7, 17, '#5d4b57', [-8, 15, 1]);
    for (const y of [3.6, 9]) for (const x of [0, 4, 8, 11.4]) k.box(1.8, 2.8, 0.2, '#fff6c9', [x, y, 6.6]);
    k.box(5, 4, 0.2, '#fff6c9', [-8, 4, 8.6]).box(5, 3, 0.2, '#fff6c9', [-8, 10.4, 8.6]).box(2, 7, 2, '#9c5a44', [9, 19, -2]).box(2, 7, 2, '#9c5a44', [2, 19, -2]);
    if (s % 2) for (let i = 0; i < 4; i++) k.tube(0.5, 8, '#ffffff', [1 + i * 3.4, 4, 9], [0, 0, 0], 0.5, 8); 
    if (s % 2) k.box(13, 0.8, 4, '#ffffff', [6.2, 8.4, 8.4]);
    return k.group();
  },
  gazebo(T) { const k = K(T).tube(5, 0.8, '#ffffff', [0, 0.4, 0], [0, 0, 0], 5, 8).cone(6.2, 3.6, '#8e44ad', [0, 7.8, 0], [0, 0, 0], 8); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.4; k.box(0.4, 6, 0.4, '#ffffff', [Math.cos(a) * 4.5, 3.4, Math.sin(a) * 4.5]); } return k.group(); },
  flowers(T, { k: s = 0, w = 14 } = {}) { const k = K(T).box(w, 0.8, 4, '#4b8a3a', [0, 0.4, 0]); for (let i = 0; i < w * 2.4; i++) k.box(0.7, 0.7, 0.7, pickOf(['#ff4fa3', '#ffd23f', '#ffffff', '#b66cff', '#ff7a1a'], i + s), [((i * 0.618) % 1 - 0.5) * w, 1, ((i * 0.37) % 1 - 0.5) * 3.4], [0.6, i, 0]); return k.group(); },
  // Cyrus Dallin's rider with open arms, on his granite block at the end of the boulevard.
  appeal(T) {
    const b = '#6f8f78';
    const k = K(T).box(11, 1.4, 15, '#c9c1b5', [0, 0.7, 0]).box(8, 6, 12, '#a9a196', [0, 4, 0]);
    k.box(2.6, 2.8, 7, b, [0, 11.6, 0]).box(1.5, 3.6, 1.8, b, [0, 13.6, 3.8], [0.5, 0, 0]).box(1.2, 1.4, 2.6, b, [0, 14.8, 5.2], [0.35, 0, 0]).box(0.5, 3, 0.6, b, [0, 10.8, -3.8], [-0.2, 0, 0]);
    for (const x of [-0.9, 0.9]) for (const z of [-2.7, 2.7]) k.box(0.7, 3.8, 0.8, b, [x, 8.8, z]);
    k.box(1.7, 3, 1.3, b, [0, 14.4, -0.6], [-0.12, 0, 0]).ball(0.75, b, [0, 16.8, -0.9]);
    for (const s of [-1, 1]) k.box(3, 0.6, 0.6, b, [s * 2, 14.6, -0.2], [0, s * -0.35, s * -0.3]).box(0.8, 2.8, 0.9, b, [s * 1.6, 11.8, 0]);
    for (let i = 0; i < 5; i++) k.box(0.4, 1.8, 0.2, b, [(i - 2) * 0.4, 17.9, -1.3], [-0.3, 0, (2 - i) * 0.24]);
    return k.group();
  },
  painter(T, { k: s = 0 } = {}) {
    const k = K(T).box(0.15, 4, 0.15, '#8a5a34', [-0.9, 2, 1.6], [0.1, 0, 0.12]).box(0.15, 4, 0.15, '#8a5a34', [0.9, 2, 1.6], [0.1, 0, -0.12]).box(2.8, 2.2, 0.15, '#ffffff', [0, 3, 1.5]).box(2.2, 0.8, 0.18, '#3aa0e0', [0, 3.4, 1.45]).box(2.2, 0.7, 0.18, '#3fbf57', [0, 2.6, 1.45]);
    return person(k, 0.4, 0, pickOf(CROWD, s), { hat: '#c0204f', s: 1.2 }).group();
  },
  greenhouse(T) { const k = K(T).box(18, 5, 9, '#d8f3ec', [0, 2.5, 0]).roof(18, 4, 9, '#c2e8df', [0, 5, 0]); for (let x = -9; x <= 9; x += 3) k.box(0.3, 5, 9.2, '#ffffff', [x, 2.5, 0]); return k.group(); },
  hedge(T, { w = 14 } = {}) { return K(T).box(w, 3, 2.4, '#2f8a44', [0, 1.5, 0]).box(w + 0.1, 0.5, 2.5, '#48b560', [0, 3, 0]).group(); },

  // ----- fieldhouse, drag strip, snow -----
  hoop(T) { const k = K(T).box(1, 11, 1, '#3a4a6b', [0, 5.5, -3]).box(0.7, 0.7, 4, '#3a4a6b', [0, 11, -1.5]).box(7, 4.6, 0.3, '#ffffff', [0, 12, 0.4]).box(2.4, 1.8, 0.34, '#e63946', [0, 11.4, 0.42]).box(2, 1.4, 0.36, '#ffffff', [0, 11.4, 0.43]); k.add(new T.TorusGeometry(1.3, 0.16, 5, 14), '#ff7a1a', [0, 10.2, 2], [Math.PI / 2, 0, 0]); return k.group(); },
  stands(T, { w = 40, k: s = 0 } = {}) {
    const k = K(T);
    for (let r = 0; r < 9; r++) { k.box(w, 1.3, 2, r % 2 ? '#b57f45' : '#c99658', [0, 0.6 + r * 1.3, -r * 1.9]); for (let c = 0; c < w / 1.6 - 1; c++) if ((r * 31 + c * 17 + s) % 9 > 1) k.box(0.9, 1.3, 0.7, pickOf(['#8e44ad', '#ffffff', '#ffd23f', '#8e44ad', '#e63946'], r * 5 + c * 3 + s), [-w / 2 + 1.2 + c * 1.6, 1.9 + r * 1.3, -r * 1.9]).box(0.55, 0.55, 0.55, pickOf(['#f1c9a5', '#8d5a3b', '#e0ac7e'], r + c), [-w / 2 + 1.2 + c * 1.6, 2.8 + r * 1.3, -r * 1.9]); }
    return k.group();
  },
  xmastree(T) { const k = K(T).box(0.5, 8, 0.5, '#2b2b33', [0, 4, 0]); const L = K(T); ['#ffd23f', '#ffd23f', '#ffd23f', '#3dff7a', '#ff2a2a'].forEach((c, i) => L.ball(0.6, c, [-0.9, 7.4 - i * 1.4, 0.3]).ball(0.6, c, [0.9, 7.4 - i * 1.4, 0.3])); return k.group(L); },
  snowman(T) { return K(T).ball(2, '#ffffff', [0, 1.7, 0]).ball(1.4, '#ffffff', [0, 4.3, 0]).ball(1, '#ffffff', [0, 6.2, 0]).cone(0.2, 1.2, '#ff7a1a', [0, 6.2, 1.3], [Math.PI / 2, 0, 0]).tube(1.1, 0.15, '#2b2b33', [0, 7, 0]).tube(0.7, 1.2, '#2b2b33', [0, 7.6, 0]).box(2, 0.4, 2, '#e63946', [0, 5.4, 0]).group(); },
};

export function gearWheel(T, r, h, color, teeth) {
  const big = r > 20;
  const k = new Kit(T).tube(r * (big ? 0.66 : 0.9), h, big ? '#5a6478' : color, [0, 0, 0], [0, 0, 0], r * (big ? 0.66 : 0.9), 40).tube(r * 0.3, h * 1.02, big ? '#c9942a' : '#5a6072', [0, 0, 0], [0, 0, 0], r * 0.3, 20).tube(r * 0.08, h * 1.04, '#ffb020', [0, 0, 0], [0, 0, 0], r * 0.08, 12);
  const wide = (r * Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const at = (d, y = 0) => [Math.cos(a) * d, y, Math.sin(a) * d];
    if (big) {
      // Teeth long enough to drive on, with a painted edge, and the dark gap showing between them.
      const c = i % 2 ? '#cfd8e6' : '#76829a';
      k.box(r * 0.42, h, wide * 0.96, c, at(r * 0.83), [0, -a, 0]);
      k.box(r * 0.42, h * 1.02, 1.1, '#1f2230', [at(r * 0.83)[0] - Math.sin(a) * wide * 0.48, 0, at(r * 0.83)[2] + Math.cos(a) * wide * 0.48], [0, -a, 0]);
      k.box(r * 0.03, h * 1.03, wide * 0.8, i % 2 ? '#ffb020' : '#2b2b33', at(r * 1.02), [0, -a, 0]);
      k.box(r * 0.03, h * 1.03, wide * 0.7, i % 2 ? '#2b2b33' : '#ffb020', at(r * 0.63), [0, -a, 0]);
      if (i % 5 === 0) k.box(r * 0.36, h * 1.02, 6, '#e63946', at(r * 0.47), [0, -a, 0]);
    } else k.box(r * 0.14, h, wide / 2, i % 2 ? color : '#a4aec0', at(r * 0.96), [0, -a, 0]);
  }
  return k.mesh();
}

export function railcar(T, { k: n = 0, color = '#a84a37', through = false } = {}) {
  const k = new Kit(T);
  if (through) k.box(5, 0.8, 13.4, color, [0, 1.1, 0]).box(5, 0.8, 13.4, color, [0, 9.6, 0]).box(5, 9, 1.6, '#ffd23f', [0, 5.3, -6.2]).box(5, 9, 1.6, '#ffd23f', [0, 5.3, 6.2]);
  else k.box(4.6, 7, 13.2, color, [0, 5, 0]).box(4.8, 0.5, 13.4, '#3d2a20', [0, 8.6, 0]).box(4.7, 6, 3.4, '#6b2f22', [0, 4.8, 0]);
  if (!through) for (let z = -5.5; z <= 5.5; z += 2.2) if (Math.abs(z) > 2) k.box(4.75, 7, 0.25, '#7a3324', [0, 5, z]);
  for (const z of [-4.6, 4.6]) for (const x of [-1.8, 1.8]) k.tube(0.8, 0.5, '#2b2b33', [x, 0.8, z], [0, 0, Math.PI / 2], 0.8, 8);
  const g = k.group();
  if (!through) { const l = label(T, pickOf(['MUNCIE & WESTERN', 'FRUIT JAR LINE', 'GEAR CITY RR', 'HIPPO FREIGHT'], n), 6, 1.4, color, '#ffffff'); l.position.set(2.42, 6.6, 0); l.rotation.y = Math.PI / 2; const m = l.clone(); m.position.x = -2.42; m.rotation.y = -Math.PI / 2; g.add(l, m); }
  return g;
}

export function plane(T, { color = '#e63946', k: n = 0, bi = false } = {}) {
  const c = pickOf([color, '#3a8fdc', '#ffd23f', '#2fbf71'], n);
  const k = new Kit(T).box(1.4, 1.5, 7, c, [0, 0, -0.6]).cone(1, 1.6, '#ffffff', [0, 0, 3.6], [Math.PI / 2, 0, 0.78], 4).box(12, 0.3, 2.2, '#ffffff', [0, bi || n % 2 ? 1.5 : 0.5, 1]).box(12.1, 0.32, 0.6, c, [0, bi || n % 2 ? 1.5 : 0.5, 1]).box(4, 0.2, 1.3, c, [0, 0.3, -3.8]).box(0.25, 1.8, 1.4, c, [0, 1.1, -3.8]).box(0.9, 0.8, 1.6, '#253248', [0, 1, 0.2]);
  if (bi || n % 2) k.box(12, 0.3, 2.2, '#ffffff', [0, -0.7, 1]).box(0.2, 2.2, 0.2, c, [4, 0.4, 1]).box(0.2, 2.2, 0.2, c, [-4, 0.4, 1]);
  k.tube(0.5, 0.3, '#1b1b22', [-1.2, -1.5, 1.4], [0, 0, Math.PI / 2], 0.5, 8).tube(0.5, 0.3, '#1b1b22', [1.2, -1.5, 1.4], [0, 0, Math.PI / 2], 0.5, 8);
  const g = k.group();
  const prop = new Kit(T).box(4.4, 0.35, 0.12, '#5a4030', [0, 0, 0]).mesh();
  prop.position.z = 4.5;
  g.add(prop);
  g.userData.tick = (dt) => { prop.rotation.z += dt * 30; };
  return g;
}

function giant(T, kind, top = false) {
  const tin = kind === 'tin';
  const skin = tin ? '#b9c4d2' : '#e8b48a';
  const shirt = tin ? '#aab6c6' : '#d62839';
  const legs = tin ? '#98a5b7' : '#2f4f9a';
  const k = new Kit(T);
  for (const s of [-1, 1]) {
    if (!top) k.box(4.4, 3, 6.4, tin ? '#7f8ca0' : '#5a3a22', [s * 3.2, 1.5, 1]).box(3.6, 11, 3.6, legs, [s * 2.7, 8.4, 0]);
    k.box(3, 10, 3, shirt, [s * 6.4, 21, 1.6], [-0.5, 0, s * 0.12]).ball(1.8, skin, [s * 6.8, 16.6, 4.6]);
  }
  k.box(10, 11, 5.6, shirt, [0, 19.4, 0]).box(10.2, 1.4, 5.8, '#2b2b33', [0, 14.2, 0]).tube(1.5, 2, skin, [0, 25.6, 0]);
  if (tin) { k.tube(2.7, 5, skin, [0, 28.6, 0], [0, 0, 0], 2.7, 12).cone(3.2, 4, '#8f9cb0', [0, 33, 0], [0, 0, 0], 12).tube(0.3, 0.6, '#e63946', [0, 22, 2.9], [Math.PI / 2, 0, 0], 1.3, 8).box(0.7, 0.7, 0.3, '#1b1b22', [-1, 29.2, 2.7]).box(0.7, 0.7, 0.3, '#1b1b22', [1, 29.2, 2.7]).box(9, 5, 0.4, '#dfe6ef', [0, 18.5, 5], [-0.2, 0, 0]); } else {
    k.ball(3, skin, [0, 28.6, 0], [1, 1.1, 1]).ball(3.1, '#3a2418', [0, 27.4, 0.5], [1, 0.8, 1]).ball(2, skin, [0, 29, 1.7], [1, 0.7, 0.7]).tube(3.1, 1.8, '#d62839', [0, 31.2, 0], [0, 0, 0], 2.9, 12).ball(0.9, '#ffffff', [0, 32.8, 0]).box(0.6, 0.6, 0.3, '#1b1b22', [-1, 29.4, 2.95]).box(0.6, 0.6, 0.3, '#1b1b22', [1, 29.4, 2.95]);
    for (const y of [17, 19.6, 22.2]) k.box(10.1, 0.5, 5.7, '#5c1220', [0, y, 0]);
    k.box(0.8, 20, 0.8, '#a8703d', [8.6, 14, 6]).box(5, 3.4, 0.7, '#c9ced8', [9.6, 23, 6]);
  }
  return k.group();
}

Object.assign(PROPS, TOWN);
export { car, pickOf, CARS };
