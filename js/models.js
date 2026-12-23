// Things that move on the tracks: traffic, trains, bikes, animals, machines. The engine's
// MoverSystem drives them. Each builder gets (THREE, { k, n, through, ...options }) and returns a
// Group that travels toward +Z.
import { Kit, label, CROWD } from './props.js';
import { car, person, pickOf, CARS, railcar, plane } from './town.js';

const K = (T) => new Kit(T);
const SKIN = ['#f1c9a5', '#8d5a3b', '#e0ac7e'];

export const MODELS = {
  car: (T, { k = 0 }) => car(K(T), pickOf(CARS, k * 3 + 1)).group(),
  // Traffic: mostly cars, with a bus and a truck mixed in.
  traffic(T, { k = 0 }) {
    if (k % 5 === 2) return MODELS.bus(T, {});
    if (k % 5 === 4) return MODELS.semi(T, { k });
    return MODELS.car(T, { k });
  },
  bus(T) {
    const k = K(T).box(3.2, 3.4, 9.5, '#ffd23f', [0, 2.4, 0]).box(3.3, 1, 8.4, '#253248', [0, 3.2, 0]).box(3.3, 0.3, 9.6, '#8e44ad', [0, 1.7, 0]).box(2.6, 1.4, 0.1, '#bfe3f7', [0, 3.1, 4.78]);
    for (const x of [-1.5, 1.5]) for (const z of [-3, 3]) k.tube(0.7, 0.4, '#1b1b22', [x, 0.7, z], [0, 0, Math.PI / 2], 0.7, 8);
    return k.group();
  },
  semi(T, { k: n = 0 }) {
    const k = K(T).box(3.2, 4, 9, '#f4f4f4', [0, 3.4, -2.4]).box(3, 3.2, 3.2, pickOf(CARS, n), [0, 2.6, 4.2]).box(2.7, 1.2, 0.1, '#253248', [0, 3.5, 5.82]);
    for (const x of [-1.4, 1.4]) for (const z of [-5.6, -4, 2.6, 5]) k.tube(0.7, 0.5, '#1b1b22', [x, 0.7, z], [0, 0, Math.PI / 2], 0.7, 8);
    return k.group();
  },
  liftedtruck: (T, { k: n = 0 }) => {
    const c = pickOf(['#e63946', '#2b2b33', '#3a8fdc'], n);
    const k = K(T).box(3.4, 1.5, 7.6, c, [0, 3.2, 0]).box(3.1, 1.4, 2.7, '#253248', [0, 4.5, 0.6]).box(3, 0.2, 2.3, c, [0, 5.3, 0.6]).box(3, 0.8, 0.2, '#c9ced8', [0, 3, 3.9]).box(0.2, 3, 0.2, '#ffffff', [1.4, 5.4, -3.4]).box(0.1, 1.2, 2, '#ff9f1c', [1.4, 6.2, -4.4]);
    for (const x of [-1.8, 1.8]) for (const z of [-2.5, 2.5]) k.tube(1.5, 1.2, '#1b1b22', [x, 1.5, z], [0, 0, Math.PI / 2], 1.5, 10);
    return k.group();
  },
  bike(T, { k: n = 0 }) {
    const c = pickOf(CROWD, n);
    const k = K(T).box(0.14, 0.14, 1.9, c, [0, 1, 0]).box(0.14, 0.9, 0.14, c, [0, 1.3, -0.4]).box(1, 0.12, 0.12, '#1b1b22', [0, 1.7, 0.8]);
    for (const z of [-0.95, 0.95]) k.add(new T.TorusGeometry(0.62, 0.1, 5, 14), '#1b1b22', [0, 0.65, z], [0, Math.PI / 2, 0]);
    k.box(0.6, 1, 0.5, pickOf(CROWD, n + 2), [0, 2.2, -0.1], [0.5, 0, 0]).ball(0.34, pickOf(SKIN, n), [0, 3, 0.4]).ball(0.38, c, [0, 3.15, 0.35], [1, 0.7, 1.2]).box(0.25, 1, 0.25, '#2b2b45', [-0.25, 1.3, 0]).box(0.25, 1, 0.25, '#2b2b45', [0.25, 1.1, 0.2]);
    return k.group();
  },
  scooter(T, { k: n = 0 }) {
    const k = K(T).box(0.4, 0.15, 1.7, '#3dff7a', [0, 0.35, 0]).box(0.12, 1.7, 0.12, '#1b1b22', [0, 1.1, 0.75]).box(0.9, 0.12, 0.12, '#1b1b22', [0, 1.95, 0.75]);
    for (const z of [-0.8, 0.85]) k.tube(0.25, 0.14, '#1b1b22', [0, 0.25, z], [0, 0, Math.PI / 2], 0.25, 8);
    return person(k, 0, -0.1, pickOf(CROWD, n), { y: 0.45, skin: pickOf(SKIN, n) }).box(0.6, 0.7, 0.35, '#8f1f2d', [0, 1.7, -0.45]).group();
  },
  student: (T, { k: n = 0 }) => person(K(T), 0, 0, pickOf(CROWD, n + 1), { skin: pickOf(SKIN, n), s: 1.1 }).box(0.6, 0.8, 0.35, pickOf(CROWD, n + 4), [0, 1.4, -0.42]).group(),
  tractor(T) {
    const k = K(T).box(1.7, 1.5, 4, '#2f8a3a', [0, 2, 0.8]).box(2, 2.2, 1.9, '#253248', [0, 3.6, -1]).box(2.3, 0.2, 2.2, '#2f8a3a', [0, 4.8, -1]).tube(0.16, 1.6, '#1b1b22', [0.5, 3.4, 2]);
    for (const x of [-1.6, 1.6]) k.tube(1.6, 0.8, '#1b1b22', [x, 1.6, -1.2], [0, 0, Math.PI / 2], 1.6, 12).tube(0.8, 0.86, '#ffd23f', [x, 1.6, -1.2], [0, 0, Math.PI / 2], 0.8, 8).tube(0.8, 0.5, '#1b1b22', [x * 0.8, 0.8, 2.3], [0, 0, Math.PI / 2], 0.8, 10);
    return k.box(6, 2, 4, '#c9942a', [0, 1.9, -5]).group(K(T).ball(0.35, '#ff9f1c', [0, 5.1, -1]));
  },
  ufo(T) {
    const k = K(T).tube(5, 0.7, '#aab6c6', [0, 0, 0], [0, 0, 0], 2.4, 18).tube(2.4, 0.7, '#8b95a8', [0, -0.7, 0], [0, 0, 0], 5, 18);
    const L = K(T).ball(2.1, '#8dffcf', [0, 0.6, 0], [1, 0.8, 1]);
    for (let i = 0; i < 9; i++) L.ball(0.42, i % 2 ? '#ff4fa3' : '#ffd23f', [Math.cos(i * 0.698) * 3.9, -0.35, Math.sin(i * 0.698) * 3.9]);
    const g = k.group(L);
    const bm = new T.MeshBasicMaterial({ color: 0x9dffb0, transparent: true, opacity: 0.4, side: T.DoubleSide, depthWrite: false });
    bm.userData.glow = true;
    const beam = new T.Mesh(new T.CylinderGeometry(1.4, 4, 11, 14, 1, true), bm);
    beam.position.y = -6.3;
    g.add(beam);
    g.userData.beam = beam;
    return g;
  },
  train(T, { k = 0, through = false, color = '#a84a37' }) {
    if (k) return railcar(T, { k, through, color: pickOf([color, '#4a6b8a', '#6b7f3a', '#8a5a34'], k) });
    const q = K(T).box(4.4, 5, 13, '#8e44ad', [0, 4, 0]).box(4.6, 4, 4, '#8e44ad', [0, 7, 3]).box(4.7, 1.1, 13.2, '#ffd23f', [0, 3, 0]).box(3.6, 1.6, 0.2, '#253248', [0, 7.6, 5.05]).box(4.4, 1.2, 2, '#ffd23f', [0, 1, 6.6]);
    for (const z of [-4.6, 0, 4.6]) for (const x of [-1.8, 1.8]) q.tube(0.9, 0.5, '#2b2b33', [x, 0.9, z], [0, 0, Math.PI / 2], 0.9, 8);
    const g = q.group(K(T).ball(0.8, '#fff6c9', [0, 6, 6.6]).ball(0.4, '#ff2a2a', [1.4, 5, 6.6]).ball(0.4, '#ff2a2a', [-1.4, 5, 6.6]));
    const l = label(T, 'MUNCIE', 5, 1.4, '#8e44ad', '#ffd23f');
    l.position.set(2.24, 4.9, -1.6);
    l.rotation.y = Math.PI / 2;
    const m = l.clone();
    m.position.x = -2.24;
    m.rotation.y = -Math.PI / 2;
    g.add(l, m);
    return g;
  },
  pontoon(T) {
    const k = K(T).tube(0.8, 11, '#c9ced8', [-2, 0.4, 0], [Math.PI / 2, 0, 0], 0.8, 8).tube(0.8, 11, '#c9ced8', [2, 0.4, 0], [Math.PI / 2, 0, 0], 0.8, 8).box(6, 0.4, 11, '#f4efe4', [0, 1.2, 0]).box(6.1, 0.9, 11.1, '#8e44ad', [0, 1.6, 0]).box(5.2, 1.1, 10.2, '#f4efe4', [0, 1.7, 0]);
    k.box(5.4, 0.25, 5, '#ff9f1c', [0, 4.9, -2]).box(0.15, 3.4, 0.15, '#ffffff', [-2.4, 3.3, -4.2]).box(0.15, 3.4, 0.15, '#ffffff', [2.4, 3.3, -4.2]).box(0.15, 3.4, 0.15, '#ffffff', [-2.4, 3.3, 0.2]).box(0.15, 3.4, 0.15, '#ffffff', [2.4, 3.3, 0.2]);
    for (let i = 0; i < 6; i++) person(k, ((i % 3) - 1) * 1.6, i * 1.7 - 4.2, pickOf(CROWD, i), { y: 1.6, s: 0.85, skin: pickOf(SKIN, i) });
    return k.group();
  },
  sailboat: (T, { k = 0 }) => { const q = K(T).box(2, 1, 6, '#ffffff', [0, 0.5, 0]).cone(1, 2, '#ffffff', [0, 0.5, 3.8], [Math.PI / 2, 0, 0], 4).box(0.2, 9, 0.2, '#8a5a34', [0, 5, 0.4]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 1.6, 0.2, 0, 9.2, 0.2, 0, 1.6, -3.6, 0, 1.6, 0.8, 0, 8.4, 0.6, 0, 1.6, 3.4], 3)); return q.add(g, pickOf(['#ffd23f', '#ff4fa3', '#ffffff'], k)).group(); },
  canoe: (T, { k = 0 }) => { const q = K(T).box(1.6, 0.8, 5.4, pickOf(['#e63946', '#2fbf71'], k), [0, 0.4, 0]).cone(0.9, 1.6, pickOf(['#e63946', '#2fbf71'], k), [0, 0.4, 3.4], [Math.PI / 2, 0, 0], 4); person(q, 0, 1, '#ffd23f', { y: 0.3, s: 0.8 }); return person(q, 0, -1.4, '#3a8fdc', { y: 0.3, s: 0.8 }).group(); },
  fish: (T, { k = 0 }) => { const c = pickOf(['#6fa8c9', '#9ab86a', '#c9a24a'], k); return K(T).ball(1.1, c, [0, 0.8, 0], [0.55, 0.8, 1.7]).cone(1, 1.6, c, [0, 0.8, -2.2], [Math.PI / 2, 0, 0], 4).ball(0.7, '#f4f4f4', [0, 0.5, 0.5], [0.6, 0.6, 1.3]).ball(0.2, '#1b1b22', [0.5, 1.1, 1.1]).ball(0.2, '#1b1b22', [-0.5, 1.1, 1.1]).group(); },
  goose: (T) => K(T).ball(0.9, '#8a7a68', [0, 1.2, 0], [0.8, 0.8, 1.4]).box(0.3, 1.5, 0.3, '#1b1b22', [0, 2.1, 1]).ball(0.35, '#1b1b22', [0, 2.9, 1.1]).box(0.35, 0.3, 0.35, '#ffffff', [0, 2.7, 1.1]).cone(0.15, 0.5, '#4a4a58', [0, 2.9, 1.6], [Math.PI / 2, 0, 0], 5).box(0.15, 0.7, 0.15, '#4a4a58', [-0.3, 0.35, 0]).box(0.15, 0.7, 0.15, '#4a4a58', [0.3, 0.35, 0]).group(),
  deer: (T) => { const k = K(T).box(1, 1.2, 2.8, '#a8703d', [0, 2.3, 0]).box(0.6, 1.6, 0.6, '#a8703d', [0, 3.4, 1.4], [0.4, 0, 0]).box(0.6, 0.7, 1.2, '#a8703d', [0, 4.3, 1.9]).box(0.5, 0.5, 0.3, '#ffffff', [0, 2.7, -1.5]); for (const x of [-0.35, 0.35]) { k.box(0.1, 1.2, 0.1, '#e8d8b8', [x * 1.4, 5.2, 1.6], [0, 0, x]).box(0.1, 0.7, 0.1, '#e8d8b8', [x * 2.6, 5.4, 1.6], [0, 0, -x]); for (const z of [-1.1, 1.1]) k.box(0.25, 1.8, 0.25, '#8a5a34', [x, 0.9, z]); } return k.group(); },
  dog: (T, { k = 0 }) => { const c = pickOf(['#8a5a34', '#f4efe4', '#2b2b33'], k); const q = K(T).box(0.8, 0.8, 1.8, c, [0, 1.1, 0]).box(0.75, 0.75, 0.8, c, [0, 1.8, 1.2]).box(0.4, 0.35, 0.5, '#1b1b22', [0, 1.6, 1.7]).box(0.15, 0.8, 0.15, c, [0, 1.8, -1], [-0.6, 0, 0]); for (const x of [-0.25, 0.25]) for (const z of [-0.6, 0.6]) q.box(0.2, 0.8, 0.2, c, [x, 0.4, z]); return q.group(); },
  cat: (T, { k = 0 }) => { const c = pickOf(['#ff9a3c', '#ff8a1f'], k); const q = K(T).ball(1.3, c, [0, 1.3, 0], [1, 0.85, 1.3]).ball(0.85, c, [0, 2.1, 1.5]).cone(0.3, 0.6, c, [-0.45, 2.9, 1.5], [0, 0, 0], 4).cone(0.3, 0.6, c, [0.45, 2.9, 1.5], [0, 0, 0], 4).box(0.3, 2.2, 0.3, c, [0, 2.2, -1.7], [-0.3, 0, 0]).ball(0.7, '#fff3df', [0, 1, 1], [1, 0.8, 0.8]).ball(0.12, '#1b1b22', [-0.3, 2.3, 2.25]).ball(0.12, '#1b1b22', [0.3, 2.3, 2.25]); for (let i = 0; i < 3; i++) q.box(2, 0.25, 0.3, '#d96f12', [0, 2.2, -0.8 + i * 0.7]); return q.group(); },
  ball(T, { reach = 14 }) {
    const g = K(T).ball(3.1, '#3a3f4d', [0, 3, 0]).tube(0.8, 1.2, '#2b2b33', [0, 6.2, 0]).group();
    const c = K(T).box(0.35, 26, 0.35, '#2b2b33', [0, 19, 0]).mesh();
    g.add(c);
    void reach;
    return g;
  },
  dozer(T) {
    const k = K(T).box(3.4, 2, 5, '#ffb020', [0, 2.4, 0]).box(2.8, 2.4, 2.4, '#253248', [0, 4.4, -1]).box(3.2, 0.3, 2.8, '#ffb020', [0, 5.7, -1]).box(5.6, 2.8, 0.5, '#c9ced8', [0, 1.6, 4], [0.15, 0, 0]);
    for (const x of [-2, 2]) k.box(1, 1.7, 5.6, '#2b2b33', [x, 0.9, 0]).box(1.05, 0.5, 4.6, '#6d7486', [x, 0.9, 0]);
    return k.group(K(T).ball(0.35, '#ff7a1a', [0, 6.1, -1]));
  },
  presshead(T, { w = 16 }) {
    const k = K(T).box(w, 3.4, 6, '#8b95a8', [0, 1.7, 0]).box(w + 0.2, 0.9, 6.2, '#ffb020', [0, 0.5, 0]).box(3, 16, 3, '#c9ced8', [0, 11, 0]);
    for (let i = 0; i < 6; i++) k.box(1.4, 0.92, 6.24, '#2b2b33', [-w / 2 + 1.4 + i * (w - 2) / 5, 0.5, 0]);
    return k.group();
  },
  jet: (T, { color = '#ff8a1a' }) => { const L = K(T); for (let i = 0; i < 5; i++) L.cone(1.3 - i * 0.12, 3, i % 2 ? '#ffe28a' : color, [0, 1.4 + i * 1.1, (i % 2) * 0.5 - 0.2], [0, i, 0], 6); const g = new T.Group(); g.add(L.mesh(true)); return g; },
  boot(T, { tin = false, side = 1 }) {
    const c = tin ? '#7f8ca0' : '#5a3a22';
    const k = K(T).box(9, 5, 14, c, [0, 2.6, 1]).box(9.4, 1, 14.6, '#2b2b33', [0, 0.5, 1]).box(8, 8, 8, c, [0, 7, -2]).box(8.4, 1.2, 8.4, tin ? '#dfe6ef' : '#d62839', [0, 11, -2]).box(6.6, 34, 6.6, tin ? '#aab6c6' : '#2f4f9a', [0, 28, -2]);
    void side;
    return k.group();
  },
  plane: (T, o) => { const g = plane(T, { ...o, bi: o.k % 2 === 0 }); return g; },
  leafball: (T, { k = 0 }) => K(T).ball(1.8, pickOf(['#ff9f1c', '#e2572b', '#ffd23f'], k), [0, 1.7, 0]).ball(1.1, '#c0392b', [0.8, 2.4, 0.6]).group(),
  jetcar: (T, { k = 0 }) => { const c = pickOf(['#e63946', '#3a8fdc'], k); return K(T).box(1.8, 1, 9, c, [0, 1, 0]).cone(1, 3, c, [0, 1, 5.8], [Math.PI / 2, 0, 0], 6).tube(1.1, 4, '#c9ced8', [0, 1.8, -3], [Math.PI / 2, 0, 0], 1.1, 10).box(4, 0.2, 1.2, '#ffffff', [0, 3.2, -4]).tube(1.1, 0.7, '#1b1b22', [-1.6, 1.1, -2.6], [0, 0, Math.PI / 2], 1.1, 10).tube(1.1, 0.7, '#1b1b22', [1.6, 1.1, -2.6], [0, 0, Math.PI / 2], 1.1, 10).group(K(T).cone(1.2, 7, '#ff8a1a', [0, 1.8, -8.4], [-Math.PI / 2, 0, 0], 8).cone(0.7, 5, '#ffe28a', [0, 1.8, -7.4], [-Math.PI / 2, 0, 0], 8)); },
  basketball: (T) => K(T).ball(2.2, '#ff7a1a', [0, 2.2, 0]).tube(2.23, 0.14, '#2b1a12', [0, 2.2, 0], [0, 0, 0], 2.23, 16).tube(2.23, 0.14, '#2b1a12', [0, 2.2, 0], [Math.PI / 2, 0, 0], 2.23, 16).group(),
  sled: (T, { k = 0 }) => person(K(T).box(1.4, 0.25, 3, pickOf(CROWD, k), [0, 0.5, 0]).box(0.2, 0.3, 3.2, '#c9ced8', [-0.6, 0.2, 0]).box(0.2, 0.3, 3.2, '#c9ced8', [0.6, 0.2, 0]), 0, -0.2, pickOf(CROWD, k + 1), { y: 0.5, s: 0.9, hat: '#ffffff' }).group(),
  plow(T) { const k = K(T).box(3.2, 3, 5, '#ffb020', [0, 3, -1.6]).box(3, 2.6, 2.6, '#ffb020', [0, 2.8, 2.4]).box(2.6, 1, 0.1, '#253248', [0, 3.6, 3.76]).box(6, 2.2, 0.4, '#e63946', [0, 1.3, 5], [0.2, 0.25, 0]); for (const x of [-1.5, 1.5]) for (const z of [-3, 2.4]) k.tube(0.9, 0.6, '#1b1b22', [x, 0.9, z], [0, 0, Math.PI / 2], 0.9, 9); return k.group(K(T).ball(0.4, '#ff9f1c', [0, 4.5, 2.4])); },
};
