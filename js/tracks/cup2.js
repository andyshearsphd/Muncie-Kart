// Second cup: Prairie Creek Reservoir, Cardinal Greenway, Cornbread Road, The Mall. Invented layouts.
import { streets } from '../../engine/src/trackdata.js';
import { dress } from '../dress.js';

const scale = (pts, k) => pts.map(([x, z, r]) => (r === undefined ? [x * k, z * k] : [x * k, z * k, r]));

export const PRAIRIE = {
  id: 'prairie',
  name: 'Prairie Creek Reservoir',
  short: 'Prairie Creek',
  blurb: 'Beach, shallows, and a jump over a pontoon party',
  bannerText: 'PRAIRIE CREEK',
  halfWidth: 10,
  laps: 3,
  seed: 41,
  trees: 330,
  postGap: 14,
  points: [[-60, 178], [40, 180], [130, 168], [206, 122], [238, 40], [232, -50], [180, -128], [84, -164], [-10, -160], [-96, -132], [-176, -172], [-262, -182], [-322, -116], [-296, -28], [-330, 56], [-296, 140], [-210, 176], [-130, 170]],
  water: [{ x: 30, z: 8, rx: 158, rz: 116, y: -0.5 }, { x: 262, z: -10, rx: 74, rz: 62, y: -0.5 }],
  heights: [[0, 0.4], [0.12, 1], [0.2, 0.1], [0.34, 0.1], [0.42, 3], [0.55, 13], [0.62, 7], [0.7, 15], [0.8, 4], [0.9, 0.3]],
  surfaces: [[0, 'sand'], [0.1, 'asphalt'], [0.232, 'water'], [0.31, 'asphalt'], [0.4, 'dirt'], [0.78, 'gravel'], [0.88, 'sand']],
  ramps: [{ at: 0.225, len: 15, h: 3.8 }, { at: 0.655, len: 12, h: 2.2 }],
  banks: [{ at: 0.59, deg: 10, len: 120 }],
  branches: [
    // Straight across the shallows by the beach instead of around the point.
    { from: 0.845, to: 0.985, halfWidth: 7.5, cpu: 0.4, points: [[-190, 118], [-130, 128]], heights: [[0.5, 0]], surfaces: [[0, 'sand'], [0.25, 'water'], [0.75, 'sand']], wall: 'none', verge: 'sand' },
  ],
  walls: [{ from: 0.2, to: 0.33, style: 'rail' }, { from: 0.86, to: 0.1, style: 'rail' }, { from: 0.4, to: 0.8, style: 'fence' }],
  items: { boxes: [0.05, 0.36, 0.52, 0.74], pads: [{ f: 0.195, lat: 0 }, { f: 0.62, lat: 0.2 }, { f: 0.93, lat: -0.4 }], coins: [0.1, 0.28, 0.46, 0.7, { b: 0, f: 0.45, lat: 0 }], hazards: [{ f: 0.45, type: 'cones', lat: 1 }] },
  movers: [
    { type: 'still', model: 'pontoon', at: 0.2425, lat: 0, lift: -0.5, r: 2.6, hl: 4.2, tall: 2.6, hit: 'bounce' },
    { type: 'path', model: 'sailboat', count: 1, speed: 6, line: [[-60, 60, -0.4], [120, -40, -0.4]], hit: null, wave: 0.2 },
    { type: 'path', model: 'sailboat', count: 1, speed: 5, offset: 9, line: [[100, 60, -0.4], [-40, -50, -0.4]], hit: null, wave: 0.2 },
    { type: 'path', model: 'goose', count: 4, gap: 3, speed: 3.6, path: [[0.83, -14], [0.83, 14]], r: 1, tall: 2.6, hit: 'slow', bob: 0.15 },
    { type: 'path', model: 'fish', count: 1, speed: 15, every: 4.5, path: [[0.29, -16, -2], [0.29, -8, 5], [0.29, 0, 7], [0.29, 8, 5], [0.29, 16, -2]], r: 1.2, tall: 1.6, hit: 'spin' },
  ],
  props: [
    ['lifeguard', 0.02, -3, {}], ['lifeguard', 0.95, 5, {}], ['dock', 0.075, -14, { turn: 1.57, level: -0.4 }], ['sign', 0.17, 3, { text: 'BOAT RAMP', turn: 0 }], ['cabin', 0.5, -14, {}], ['cabin', 0.6, 15, {}], ['shelter', 0.12, 18, {}], ['stand', 0.99, 6, { text: 'SNO CONES' }],
  ],
  rows: [
    { p: 'umbrella', from: 0.92, to: 0.995, every: 13, side: -1, off: 5, opts: [{ color: '#e63946' }, { color: '#3a8fdc' }, { color: '#ffd23f' }] },
    { p: 'umbrella', from: 0.01, to: 0.09, every: 15, side: 1, off: 6, opts: [{ color: '#ff4fa3' }, { color: '#2fbf71' }, { color: '#ff9f1c' }] },
  ],
  crops: [{ kind: 'reeds', from: 0.33, to: 0.41, side: -1, rows: 3 }, { kind: 'reeds', from: 0.1, to: 0.16, side: -1, rows: 2 }],
  signs: ['NO WAKE', 'BAIT', 'SLOW? NO', 'CAMPING'],
  theme: { skyTop: '#ff9a5a', skyBottom: '#ffe8b8', fog: 0xffe2b0, grassA: '#9ccf5e', grassB: '#8ec252', wallA: '#ffffff', wallB: '#3a8fdc', water: '#3f9fd8', cloud: 0xffe6d0, tint: 0xfff0d8, kartTint: 0xfff4e4, bannerBg: '#2f7fc0', curbA: '#3a8fdc', postColors: [0xffffff, 0x3a8fdc] },
  decorate: dress,
};

const greenRiver = [[250, 260], [238, 120], [244, 0], [240, -110], [252, -240], [244, -420]];
export const GREENWAY = {
  id: 'greenway',
  name: 'Cardinal Greenway',
  short: 'Cardinal Greenway',
  blurb: 'Narrow, fast and wooded. Watch for bicycles',
  bannerText: 'THE GREENWAY',
  halfWidth: 7.6,
  laps: 3,
  seed: 52,
  trees: 620,
  postGap: 20,
  points: [[-190, 0], [-90, 2], [20, -6], [130, 0], [240, 6], [330, -16], [384, -84], [366, -164], [290, -204], [200, -190], [110, -214], [30, -258], [-60, -262], [-130, -214], [-214, -196], [-300, -216], [-372, -168], [-378, -80], [-320, -16]],
  water: [{ path: greenRiver, w: 46, y: -1 }],
  heights: [[0, 4], [0.12, 4], [0.22, 8], [0.3, 7], [0.4, 9], [0.52, 8], [0.62, 16], [0.75, 6], [0.88, 3]],
  bridges: [{ from: 0.2, to: 0.27 }, { from: 0.44, to: 0.51 }],
  surfaces: [[0, 'asphalt'], [0.202, 'wood'], [0.268, 'asphalt'], [0.442, 'wood'], [0.508, 'asphalt'], [0.7, 'gravel'], [0.8, 'asphalt']],
  autoBank: 6,
  ramps: [{ at: 0.66, len: 12, h: 2.2 }],
  walls: [{ from: 0.19, to: 0.28, style: 'rail' }, { from: 0.43, to: 0.52, style: 'rail' }],
  branches: [
    { from: 0.49, to: 0.7, halfWidth: 6, cpu: 0.45, points: [[150, -252], [70, -296], [-30, -312], [-116, -270]], heights: [[0.3, 2], [0.7, 8]], surfaces: [[0, 'dirt']], ramps: [{ at: 0.42, len: 11, h: 2.6 }], wall: 'fence' },
  ],
  items: { boxes: [0.08, 0.32, 0.56, 0.84, { b: 0, f: 0.25 }], pads: [{ f: 0.17, lat: 0 }, { f: 0.72, lat: 0.3 }, { b: 0, f: 0.34, lat: 0 }], coins: [0.04, 0.24, 0.47, 0.78, { b: 0, f: 0.6, lat: 0 }, { b: 0, f: 0.75, lat: 0 }], hazards: [{ f: 0.92, type: 'cones', lat: 1 }] },
  movers: [
    { type: 'lane', model: 'bike', n: 6, dir: 1, speed: 15, lat: [0.62, 0.62, 0.1], r: 0.9, hl: 0.7, tall: 2.6, hit: 'slow' },
    { type: 'lane', model: 'bike', n: 5, dir: -1, speed: 11, lat: [-0.62], r: 0.9, hl: 0.7, tall: 2.6, hit: 'slow' },
    { type: 'path', model: 'deer', count: 2, gap: 5, speed: 13, every: 9, path: [[0.61, -34], [0.61, 34]], bob: 1.1, r: 1.3, tall: 3, hit: 'spin' },
    { type: 'path', model: 'traffic', count: 3, gap: 17, speed: 20, every: 7, solid: true, path: [[0.885, 70], [0.885, -70]], flat: true, r: 1.7, hl: 2.4, hit: 'bounce' },
    { type: 'path', model: 'canoe', count: 2, gap: 9, speed: 5, line: [[243, 60, -0.9], [244, -260, -0.9]], hit: null, wave: 0.15 },
  ],
  keepOff: [{ path: [[-372, -30], [-300, -110]], w: 1 }],
  clearings: [{ f: 0.965, lat: -36, r: 30 }],
  props: [
    ['depot', 0.045, -15, {}], ['truss', 0.235, 0, { lat: 0, turn: 0, w: 27, len: 40 }], ['truss', 0.475, 0, { lat: 0, turn: 0, w: 27, len: 40, color: '#8a5a4a' }],
    ['sign', 0.86, 3, { text: 'STOP AHEAD', turn: 0, w: 8 }], ['sign', 0.14, 3, { text: 'MILE 12', turn: 0, w: 6, color: '#2f8a44' }], ['sign', 0.39, -3, { text: 'MILE 13', turn: 0, w: 6, color: '#2f8a44' }], ['cabin', 0.33, 16, {}], ['shelter', 0.79, -16, {}],
  ],
  rows: [{ p: 'pines', from: 0.27, to: 0.98, every: 62, side: 0, off: 11 }],
  signs: ['SHARE THE TRAIL', 'ON YOUR LEFT!', 'DEER XING'],
  theme: { skyTop: '#49a8e8', skyBottom: '#e4f7d8', fog: 0xd8f0cc, fogNear: 60, fogFar: 330, grassA: '#5fb04a', grassB: '#55a542', wall: 'fence', water: '#4aa0b8', bannerBg: '#c0392b', curbA: '#2f8a44', roadLine: '#ffe34a', particles: { n: 60, colors: [0xfff6c9, 0xe8ffb0], size: 0.28, fall: 0.3, float: 1.4, drift: 2 } },
  decorate: dress,
};


export const CORNBREAD = {
  id: 'cornbread',
  name: 'Cornbread Road',
  short: 'Cornbread Road',
  blurb: 'October twilight, cut-throughs in the corn, and something overhead',
  bannerText: 'CORNBREAD RD',
  halfWidth: 9,
  laps: 3,
  seed: 63,
  trees: 40,
  postGap: 18,
  points: streets(scale([[-150, 0], [270, 0], [270, -165], [440, -165], [440, -350], [130, -350], [130, -230], [-70, -230], [-70, -390], [-320, -390], [-320, 0]], 0.74), 32),
  heights: [[0, 0], [0.13, 2], [0.24, 6], [0.36, 1], [0.48, 5], [0.62, 0], [0.8, 7], [0.92, 1]],
  surfaces: [[0, 'asphalt'], [0.3, 'gravel'], [0.55, 'asphalt'], [0.8, 'dirt'], [0.93, 'asphalt']],
  ramps: [{ at: 0.86, len: 13, h: 2.6 }],
  autoBank: 4,
  branches: [
    { from: 0.155, to: 0.335, halfWidth: 5.6, cpu: 0.45, points: [[180, -42], [214, -78], [262, -78], [300, -108]], surfaces: [[0, 'dirt']], wall: 'none', verge: 'dirt' },
    { from: 0.505, to: 0.68, halfWidth: 5.6, cpu: 0.45, points: [[74, -206], [40, -240], [10, -214], [-20, -240], [-34, -268]], surfaces: [[0, 'dirt']], wall: 'none', verge: 'dirt' },
  ],
  items: { boxes: [0.07, 0.27, 0.47, 0.74], pads: [{ f: 0.12, lat: -0.3 }, { f: 0.42, lat: 0.3 }, { f: 0.83, lat: 0 }, { b: 0, f: 0.8, lat: 0 }, { b: 1, f: 0.8, lat: 0 }], coins: [0.22, 0.5, 0.7, 0.96, { b: 0, f: 0.4, lat: 0 }, { b: 1, f: 0.4, lat: 0 }], hazards: [{ f: 0.38, type: 'oil', lat: 0.1 }] },
  movers: [
    { type: 'ufo', model: 'ufo', speed: 21, r: 4.6, from: 0.45, carry: [0.05, 0.1] },
    { type: 'lane', model: 'tractor', n: 2, dir: 1, speed: 7, lat: [0.5, -0.5], r: 1.9, hl: 3, tall: 4, hit: 'bounce' },
    { type: 'path', model: 'dog', count: 1, speed: 9, path: [[0.78, 20], [0.78, -20]], r: 0.8, tall: 1.6, hit: 'slow', bob: 0.4 },
  ],
  walls: [{ from: 0, to: 1, style: 'fence' }],
  crops: [{ kind: 'corn', from: 0.02, to: 0.76, rows: 4 }, { kind: 'corn', from: 0.84, to: 0.97, rows: 3 }, { kind: 'corn', b: 0, from: 0.12, to: 0.88, rows: 2, off: -1.6 }, { kind: 'corn', b: 1, from: 0.12, to: 0.88, rows: 2, off: -1.6 }],
  clearings: [{ f: 0.79, lat: 50, r: 60 }],
  props: [['barn', 0.79, 22, {}], ['silo', 0.765, 26, {}], ['house', 0.81, -18, {}], ['pumpkins', 0.775, -3, {}], ['pumpkins', 0.99, 3, {}], ['pumpkins', 0.012, -3, {}], ['cropcircle', 0.4, 50, { turn: 0 }], ['scarecrow', 0.1, 3, {}], ['scarecrow', 0.3, -3, {}], ['scarecrow', 0.56, 3, {}], ['scarecrow', 0.9, -3, {}], ['sign', 0.045, -3, { text: 'CORN MAZE', turn: 0, color: '#ff7a1a' }], ['sign', 0.45, 3, { text: 'THEY ARE HERE', turn: 0, color: '#2f8a44' }]],
  signs: [],
  theme: { skyTop: '#2a1f5c', skyBottom: '#ff8a4a', fog: 0xb06a6a, fogNear: 50, fogFar: 360, grassA: '#8f9a4a', grassB: '#848f42', wallA: '#ffffff', stars: true, clouds: false, tint: 0xb39ac8, kartTint: 0xd8c8e8, bannerBg: '#ff7a1a', postColors: [0xff7a1a, 0xffffff], particles: { n: 90, colors: [0xd8ff6a, 0xfff08a], size: 0.4, fall: 0, float: 1.6, drift: 2.4, blink: true, height: 14 } },
  decorate: dress,
};

const STORES = [{ text: 'PRETZEL HUT', color: '#c97a2a' }, { text: 'SHOE BIN', color: '#3a8fdc' }, { text: 'HIPPO TOYS', color: '#8e44ad' }, { text: 'RECORD RACK', color: '#e63946' }, { text: 'GLAMOUR PIX', color: '#ff4fa3' }, { text: 'ARCADE', color: '#2b2b33' }, { text: 'CANDLES', color: '#2fbf71' }, { text: 'HAT ZONE', color: '#ff9f1c' }, { text: 'JEANS', color: '#2f5f9e' }, { text: 'ORANGE CUP', color: '#ff7a1a' }];
export const MALL = {
  id: 'mall',
  name: 'The Mall',
  short: 'The Mall',
  blurb: 'It gets torn down while you race',
  bannerText: 'THE MALL',
  halfWidth: 10,
  shoulder: 3.2,
  laps: 3,
  seed: 74,
  trees: 0,
  posts: false,
  points: streets([[-170, 0], [235, 0], [235, -165], [55, -165], [55, -310], [-135, -310], [-135, -170], [-330, -170], [-330, 0]], 36),
  heights: [[0, 0], [0.36, 0], [0.42, 5], [0.58, 5], [0.66, 0]],
  surfaces: [[0, 'tile']],
  byLap: {
    2: { surfaces: [[0, 'tile'], [0.14, 'rubble'], [0.24, 'tile'], [0.44, 'rubble'], [0.58, 'tile'], [0.8, 'rubble'], [0.9, 'tile']] },
    3: { surfaces: [[0, 'rubble'], [0.1, 'tile'], [0.2, 'rubble'], [0.4, 'dirt'], [0.62, 'rubble'], [0.75, 'tile'], [0.82, 'rubble']] },
  },
  ramps: [{ at: 0.27, len: 12, h: 2.2 }],
  branches: [
    // The wall of the department store comes down after the first lap.
    { from: 0.165, to: 0.47, halfWidth: 7, cpu: 0.7, laps: [2, 3], points: [[162, -46], [132, -92], [150, -128], [100, -200], [90, -240]], surfaces: [[0, 'rubble'], [0.3, 'tile'], [0.7, 'rubble']], heights: [[0.4, 2]], ramps: [{ at: 0.3, len: 10, h: 2 }], wall: 'tires' },
  ],
  roofs: [{ from: 0, to: 1, h: 13.5, color: '#efe9dc', beam: '#c9bfae', light: '#dff3ff', over: 6, laps: [1] }, { from: 0.55, to: 0.8, h: 13.5, color: '#d8cfbf', beam: '#a89c88', light: '#dff3ff', over: 6, laps: [2] }],
  items: { boxes: [0.06, 0.3, 0.52, 0.78], pads: [{ f: 0.24, lat: 0 }, { f: 0.7, lat: 0.3 }, { b: 0, f: 0.62, lat: 0 }], coins: [0.1, 0.36, 0.6, 0.93, { b: 0, f: 0.4, lat: 0 }], hazards: [{ f: 0.35, type: 'cones', lat: 1 }, { f: 0.88, type: 'cones', lat: -1 }] },
  movers: [
    { type: 'beat', model: 'ball', anim: 'swing', at: 0.13, reach: 13, period: 4.2, laps: [2, 3], r: 3, tall: 6, hit: 'spin' },
    { type: 'beat', model: 'ball', anim: 'swing', at: 0.62, reach: 13, period: 3.8, phase: 0.4, laps: [2, 3], r: 3, tall: 6, hit: 'spin' },
    { type: 'beat', model: 'ball', anim: 'swing', at: 0.86, reach: 13, period: 4, phase: 0.2, laps: [3], r: 3, tall: 6, hit: 'spin' },
    { type: 'lane', model: 'dozer', n: 2, dir: 1, speed: 8, lat: [0.55, -0.55], laps: [2, 3], r: 2.4, hl: 2.4, tall: 5, hit: 'bounce' },
    { type: 'lane', model: 'student', n: 5, dir: 1, speed: 4, lat: [0.8, -0.8], laps: [1], bob: 0.2, r: 0.9, tall: 2.2, hit: 'slow' },
  ],
  props: [
    ['fountain', 0.03, 5, { laps: [1], scale: 0.8 }], ['fountain', 0.75, -5, { laps: [1], scale: 0.8 }], ['crane', 0.13, -22, { laps: [2, 3] }], ['crane', 0.62, 22, { laps: [2, 3] }], ['crane', 0.86, -24, { laps: [3] }],
    ['sign', 0.98, -3, { text: 'EVERYTHING MUST GO', turn: 0, w: 14, laps: [1, 2] }], ['sign', 0.16, 0, { lat: -13, text: 'WALL CLOSED', turn: 0, w: 8, laps: [1] }], ['sign', 0.4, 4, { text: 'PARDON OUR DUST', turn: 0, w: 13, laps: [2, 3], color: '#ff7a1a' }],
  ],
  rows: [
    { p: 'storefront', from: 0, to: 0.999, every: 21.5, side: 0, off: 3.4, room: 1.6, opts: STORES, laps: [1] },
    { p: 'storefront', from: 0.55, to: 0.8, every: 21.5, side: 0, off: 3.4, room: 1.6, opts: STORES, laps: [2] },
    { p: 'ruin', from: 0, to: 0.55, every: 23, side: 0, off: 3.6, room: 1.6, laps: [2, 3] },
    { p: 'ruin', from: 0.8, to: 0.999, every: 23, side: 0, off: 3.6, room: 1.6, laps: [2, 3] },
    { p: 'ruin', from: 0.55, to: 0.8, every: 23, side: 0, off: 3.6, room: 1.6, laps: [3] },
    { p: 'rubble', from: 0, to: 0.999, every: 90, side: 0, off: 9, laps: [2, 3] },
    { p: 'planter', from: 0.02, to: 0.99, every: 64, side: 0, off: 0.1, room: 0, scale: 0.7, laps: [1] },
  ],
  signs: [],
  theme: { skyTop: '#6fb4ff', skyBottom: '#f0e6d8', fog: 0xe8dcc8, fogNear: 70, fogFar: 380, grassA: '#c9c0b0', grassB: '#bfb5a4', wall: 'glass', wallA: '#c9a24a', wallB: '#ffffff', tileA: '#f7f1e6', tileB: '#d98f98', bannerBg: '#c0204f', curbA: '#c9a24a' },
  decorate: dress,
};
