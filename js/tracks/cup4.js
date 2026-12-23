// Fourth cup: Flying Field, Land of Giants, Minnetrista Blvd, Downtown After Dark. Invented layouts.
import { streets } from '../../engine/src/trackdata.js';
import { dress } from '../dress.js';
import { PROPS } from '../props.js';

export const FLYINGFIELD = {
  id: 'flyingfield',
  name: 'Flying Field',
  short: 'Flying Field',
  blurb: 'Big jumps, long glides, and a dogfight',
  bannerText: 'FLYING FIELD',
  halfWidth: 12,
  laps: 3,
  seed: 121,
  trees: 160,
  postGap: 22,
  points: [[-250, 0], [-120, 0], [20, 0], [160, -6], [280, -40], [340, -124], [316, -216], [226, -258], [126, -232], [40, -180], [-50, -190], [-126, -254], [-226, -290], [-326, -262], [-376, -180], [-374, -80], [-330, -14]],
  heights: [[0, 2], [0.13, 6], [0.2, 0], [0.34, 9], [0.42, 12], [0.5, 0], [0.62, 3], [0.7, 15], [0.8, 0], [0.92, 1]],
  surfaces: [[0, 'asphalt'], [0.2, 'turf'], [0.46, 'asphalt'], [0.56, 'turf'], [0.88, 'asphalt']],
  autoBank: 7,
  ramps: [{ at: 0.135, len: 18, h: 5, glide: 0.42 }, { at: 0.435, len: 18, h: 4.6, glide: 0.42 }, { at: 0.715, len: 19, h: 5.4, glide: 0.38 }],
  branches: [{ from: 0.508, to: 0.7, halfWidth: 8, cpu: 0.4, points: [[58, -248], [-20, -262], [-90, -262]], heights: [[0.5, 6]], surfaces: [[0, 'turf']], ramps: [{ at: 0.5, len: 15, h: 3.8, glide: 0.5 }], wall: 'hay' }],
  walls: [{ from: 0.19, to: 0.45, style: 'hay' }, { from: 0.55, to: 0.88, style: 'fence' }],
  push: [{ from: 0.88, to: 0.97, along: 7 }],
  items: { boxes: [0.05, 0.3, 0.54, 0.84], pads: [{ f: 0.1, lat: 0 }, { f: 0.395, lat: 0 }, { f: 0.675, lat: 0 }, { b: 0, f: 0.38, lat: 0 }], coins: [0.155, 0.25, 0.455, 0.735, 0.95, { b: 0, f: 0.7, lat: 0 }], hazards: [{ f: 0.34, type: 'cones', lat: -1 }, { f: 0.8, type: 'oil', lat: 0.3 }] },
  movers: [
    { type: 'path', model: 'plane', count: 2, gap: 16, speed: 34, every: 6, path: [[0.26, -90, 26], [0.27, -30, 5], [0.28, 0, 2.4], [0.29, 30, 5], [0.3, 90, 28]], r: 2.4, hl: 2.4, tall: 2.6, hit: 'spin' },
    { type: 'path', model: 'plane', count: 2, gap: 18, speed: 36, every: 7, offset: 3, path: [[0.6, 90, 26], [0.61, 30, 5], [0.62, 0, 2.4], [0.63, -30, 5], [0.64, -90, 28]], r: 2.4, hl: 2.4, tall: 2.6, hit: 'spin' },
    { type: 'path', model: 'plane', count: 3, gap: 26, speed: 44, every: 11, path: [[0.86, 0, 24], [0.9, 0, 9], [0.95, 0, 5], [0.99, 0, 12], [0.04, 0, 34]], hit: null, r: 3 },
    { type: 'path', model: 'plane', count: 4, gap: 40, speed: 38, loop: true, line: [[-100, -80, 48], [60, -40, 58], [180, -140, 44], [40, -240, 60], [-140, -170, 52], [-100, -80, 48]], hit: null },
  ],
  props: [['hangar', 0.02, -26, {}], ['hangar', 0.06, -26, { text: 'HANGAR 2' }], ['windsock', 0.12, 4, { scale: 1.3 }], ['windsock', 0.42, -4, { scale: 1.3 }], ['windsock', 0.7, 4, { scale: 1.3 }], ['bigmodel', 0.985, 12, { color: '#2fbf71', turn: 0.6 }], ['bigmodel', 0.03, 12, { color: '#ffd23f', turn: 0.6 }], ['sign', 0.1, 3, { text: 'LOOK UP', turn: 0 }], ['sign', 0.66, -3, { text: 'CLEARED FOR TAKEOFF', turn: 0, w: 15 }], ['grandstand', 0.95, 13, { w: 40 }]],
  rows: [{ p: 'runwaylights', from: 0.88, to: 0.12, every: 34, side: 0, off: 1, room: 0.4, turn: 0 }, { p: 'tent', from: 0.2, to: 0.85, every: 170, side: 0, off: 14, opts: [{ colors: ['#3a8fdc', '#ffffff'] }, { colors: ['#ff9f1c', '#ffffff'] }] }, { p: 'crowd', from: 0.2, to: 0.85, every: 120, side: 0, off: 5 }],
  signs: ['NO DRONES', 'PULL UP!', 'NICE LANDING'],
  theme: { skyTop: '#1f7cf0', skyBottom: '#d9f0ff', fogNear: 130, fogFar: 560, grassA: '#7fd06a', grassB: '#74c55f', wallA: '#c0204f', bannerBg: '#c0204f', curbA: '#c0204f' },
  decorate: dress,
};

export const GIANTS = {
  id: 'giants',
  name: 'Land of Giants',
  short: 'Land of Giants',
  blurb: 'Highway 32 at sunset. Mind the boots',
  bannerText: 'HIGHWAY 32',
  halfWidth: 11.5,
  laps: 3,
  seed: 132,
  trees: 70,
  postGap: 26,
  points: [[-290, 0], [-150, 0], [0, -4], [140, 6], [262, -14], [344, -84], [346, -186], [268, -246], [160, -226], [84, -160], [0, -130], [-74, -176], [-104, -266], [-190, -326], [-298, -304], [-352, -216], [-398, -122], [-376, -30]],
  heights: [[0, 3], [0.1, 9], [0.22, 2], [0.36, 12], [0.48, 5], [0.6, 17], [0.72, 8], [0.84, 14], [0.94, 4]],
  autoBank: 8,
  surfaces: [[0, 'asphalt'], [0.44, 'dirt'], [0.52, 'asphalt']],
  ramps: [{ at: 0.405, len: 14, h: 3 }],
  branches: [{ from: 0.48, to: 0.7, halfWidth: 7, cpu: 0.4, points: [[104, -232], [20, -218], [-60, -250]], heights: [[0.4, 13], [0.7, 15]], surfaces: [[0, 'dirt']], wall: 'fence' }],
  walls: [{ from: 0, to: 1, style: 'rail' }],
  items: { boxes: [0.06, 0.32, 0.55, 0.82], pads: [{ f: 0.13, lat: 0 }, { f: 0.37, lat: 0.3 }, { f: 0.68, lat: -0.3 }, { f: 0.93, lat: 0.4 }], coins: [0.1, 0.27, 0.5, 0.74, 0.97, { b: 0, f: 0.5, lat: 0 }], hazards: [{ f: 0.3, type: 'cones', lat: 1 }, { f: 0.78, type: 'oil', lat: -0.3 }] },
  movers: [
    { type: 'beat', model: 'boot', anim: 'stomp', at: 0.195, lat: -0.45, period: 3.2, reach: 13, r: 5, hl: 4, tall: 14, hit: 'flat', options: { side: -1 } },
    { type: 'beat', model: 'boot', anim: 'stomp', at: 0.203, lat: 0.45, period: 3.2, phase: 0.5, reach: 13, r: 5, hl: 4, tall: 14, hit: 'flat' },
    { type: 'beat', model: 'boot', anim: 'stomp', at: 0.655, lat: -0.45, period: 2.9, phase: 0.5, reach: 13, r: 5, hl: 4, tall: 14, hit: 'flat', options: { tin: true, side: -1 } },
    { type: 'beat', model: 'boot', anim: 'stomp', at: 0.663, lat: 0.45, period: 2.9, reach: 13, r: 5, hl: 4, tall: 14, hit: 'flat', options: { tin: true } },
    { type: 'lane', model: 'semi', n: 3, dir: 1, speed: 18, lat: [0.5, -0.5], range: [0.7, 0.98], r: 1.9, hl: 4, tall: 5.5, hit: 'bounce' },
    { type: 'lane', model: 'traffic', n: 2, dir: -1, speed: 14, lat: [-0.6], range: [0.24, 0.4], r: 1.6, hl: 2.4, hit: 'bounce' },
  ],
  props: [
    ['bunyan', 0.199, 0, { lat: 0, turn: 0, scale: 2.7, top: true }], ['tinman', 0.659, 0, { lat: 0, turn: 0, scale: 2.7, top: true }],
    ['roadhouse', 0.055, 15, { text: 'TIMBERS' }], ['bunyan', 0.075, 12, { turn: -0.7, scale: 0.8 }], ['roadhouse', 0.6, -18, { text: 'SHEET METAL' }], ['tinman', 0.62, 12, { turn: -0.7, scale: 0.8 }],
    ['sign', 0.16, 3, { text: 'GIANT XING', turn: 0, w: 11, color: '#ffb020' }], ['sign', 0.625, 3, { text: 'GIANT XING', turn: 0, w: 11, color: '#ffb020' }], ['gasstation', 0.9, -16, { text: 'LAST GAS' }], ['pylon', 0.03, 4, { text: 'EAT', color: '#e63946', turn: 0 }],
  ],
  rows: [{ p: 'pines', from: 0.02, to: 0.98, every: 46, side: 0, off: 13 }, { p: 'lamp', from: 0.7, to: 0.98, every: 60, side: 1, off: 1.5, opts: [{ arm: true, h: 11 }] }],
  signs: ['HWY 32', 'KILGORE AVE', 'BIG AXE SALE', 'FEE FI FO GO'],
  theme: { skyTop: '#4a2a80', skyBottom: '#ffb05a', fog: 0xf0a070, fogNear: 90, fogFar: 460, grassA: '#a89a4a', grassB: '#9c8e42', wallA: '#e8dccb', wallB: '#8a8fa0', tint: 0xffc49a, kartTint: 0xffdcc0, cloud: 0xff9a8a, bannerBg: '#2f8a44', curbA: '#ffffff', curbB: '#8a8fa0' },
  decorate: dress,
};

export const MINNETRISTA = {
  id: 'minnetrista',
  name: 'Minnetrista Blvd',
  short: 'Minnetrista Blvd',
  blurb: 'Smooth curves, mansions, painters, and very fat cats',
  bannerText: 'THE BOULEVARD',
  halfWidth: 9.8,
  laps: 3,
  seed: 143,
  trees: 300,
  postGap: 30,
  points: [[-280, 0], [-180, 16], [-80, -10], [20, -40], [120, -14], [214, 20], [306, -16], [344, -100], [290, -178], [190, -182], [104, -222], [4, -256], [-96, -224], [-190, -184], [-284, -214], [-372, -178], [-398, -90], [-356, -22]],
  heights: [[0, 3], [0.15, 6], [0.3, 1], [0.45, 7], [0.6, 12], [0.75, 6], [0.9, 2]],
  autoBank: 9,
  surfaces: [[0, 'brick'], [0.12, 'asphalt'], [0.62, 'brick'], [0.8, 'asphalt']],
  ramps: [{ at: 0.585, len: 12, h: 2.2 }],
  water: [{ path: [[-620, 90], [-360, 70], [-200, 78], [-40, 60], [120, 70], [300, 90], [560, 60]], w: 56, y: -3 }],
  branches: [
    { from: 0.49, to: 0.735, halfWidth: 6.4, cpu: 0.45, points: [[150, -166], [80, -152], [0, -178], [-90, -166]], heights: [[0.5, 6]], surfaces: [[0, 'gravel'], [0.3, 'brick'], [0.7, 'gravel']], ramps: [{ at: 0.52, len: 10, h: 2.2 }], wall: 'none' },
  ],
  walls: [{ from: 0, to: 0.44, style: 'fence' }, { from: 0.44, to: 0.7, style: 'block' }, { from: 0.7, to: 1, style: 'fence' }],
  items: { boxes: [0.07, 0.3, 0.54, 0.8], pads: [{ f: 0.18, lat: 0.3 }, { f: 0.55, lat: 0 }, { f: 0.9, lat: -0.3 }, { b: 0, f: 0.44, lat: 0 }], coins: [0.12, 0.25, 0.4, 0.71, 0.95, { b: 0, f: 0.25, lat: 0 }, { b: 0, f: 0.75, lat: 0 }], hazards: [{ f: 0.34, type: 'cones', lat: -1 }] },
  movers: [
    { type: 'path', model: 'cat', count: 2, gap: 9, speed: 3.4, path: [[0.23, -13], [0.23, 13]], r: 1.3, tall: 3, hit: 'bounce' },
    { type: 'path', model: 'cat', count: 2, gap: 9, speed: 3, path: [[0.76, 13], [0.76, -13]], r: 1.3, tall: 3, hit: 'bounce' },
    { type: 'path', model: 'cat', count: 1, speed: 3.8, path: [[0.5, -13], [0.5, 13]], r: 1.3, tall: 3, hit: 'bounce' },
    { type: 'lane', model: 'leafball', n: 4, dir: -1, speed: 8, lat: [0.5, -0.4, 0.1, -0.7], bob: 0.5, r: 1.6, tall: 3, hit: 'slow' },
    { type: 'lane', model: 'bike', n: 3, dir: 1, speed: 14, lat: [0.7], r: 0.9, hl: 0.7, tall: 2.6, hit: 'slow' },
  ],
  clearings: [{ f: 0.4, lat: -40, r: 40 }],
  props: [['appeal', 0.4, -20, {}], ['fountain', 0.06, 12, {}], ['gazebo', 0.7, 14, {}], ['greenhouse', 0.47, 20, {}], ['stand', 0.96, 6, { text: 'FARMERS MARKET' }], ['stand', 0.98, 6, { text: 'TOMATOES', color: '#2fbf71' }], ['stand', 0.94, 6, { text: 'HONEY', color: '#ffb020' }]],
  rows: [
    { p: 'mansion', from: 0.01, to: 0.4, every: 66, side: -1, off: 24, opts: [{ color: '#d9c7a4' }, { color: '#b8745a' }, { color: '#e8e2d4' }, { color: '#a8a090' }] },
    { p: 'mansion', from: 0.64, to: 0.98, every: 74, side: 1, off: 24, opts: [{ color: '#b8745a' }, { color: '#d9c7a4' }, { color: '#9aa88a' }] },
    { p: 'painter', from: 0.03, to: 0.97, every: 105, side: 0, off: 4 }, { p: 'lamp', from: 0, to: 0.99, every: 58, side: 0, off: 1.6, opts: [{ h: 8 }] }, { p: 'flowers', from: 0.05, to: 0.95, every: 52, side: 0, off: 4, room: 2 },
  ],
  crops: [{ kind: 'flowers', b: 0, from: 0.1, to: 0.9, rows: 3, off: -1.4 }, { kind: 'hedge', from: 0.44, to: 0.7, rows: 1, off: 2 }],
  signs: ['GARDEN TOUR', 'PAINTERS AT WORK', 'CAT NAP ZONE'],
  theme: { skyTop: '#4d9be8', skyBottom: '#fff0d8', fog: 0xfbeed6, grassA: '#93c456', grassB: '#87b84c', wallA: '#c9a98a', wallB: '#f1e9d8', water: '#4f9ab0', bannerBg: '#7a2f5f', curbA: '#7a2f5f', treeTints: [0xff9a3a, 0xffd23f, 0xe2572b, 0xb8c84a], particles: { n: 130, colors: [0xff9f1c, 0xe2572b, 0xffd23f], size: 0.5, fall: 2, drift: 6 } },
  decorate: dress,
};

const TRAIN_X = 26;
export const DOWNTOWN = {
  id: 'downtown',
  name: 'Downtown After Dark',
  short: 'Downtown After Dark',
  pin: 'Downtown',
  blurb: 'Tight blocks, neon, a train, and somebody waiting at City Hall',
  bannerText: 'DOWNTOWN',
  halfWidth: 8.8,
  shoulder: 3,
  laps: 3,
  seed: 154,
  trees: 0,
  postGap: 34,
  points: streets([[-150, 0], [206, 0], [206, -106], [100, -106], [100, -196], [206, -196], [206, -300], [-22, -300], [-22, -196], [-116, -196], [-116, -300], [-250, -300], [-250, -98], [-350, -98], [-350, 0]], 27),
  heights: [[0, 0], [0.18, 0], [0.28, 5], [0.42, 0], [0.55, 0], [0.7, 6], [0.82, 1]],
  surfaces: [[0, 'asphalt'], [0.19, 'brick'], [0.38, 'asphalt'], [0.56, 'brick'], [0.73, 'asphalt']],
  ramps: [{ at: 0.34, len: 11, h: 2.2 }, { at: 0.745, len: 11, h: 2.2 }],
  branches: [
    { from: 0.505, to: 0.69, halfWidth: 5.4, cpu: 0.5, points: [[-54, -250], [-76, -236]], surfaces: [[0, 'brick']], wall: 'tires' },
  ],
  items: { boxes: [0.07, 0.26, 0.5, 0.8], pads: [{ f: 0.13, lat: 0.3 }, { f: 0.72, lat: 0 }, { f: 0.93, lat: 0 }, { b: 0, f: 0.7, lat: 0 }], coins: [0.04, 0.2, 0.44, 0.64, 0.88, { b: 0, f: 0.4, lat: 0 }], hazards: [{ f: 0.3, type: 'oil', lat: -0.2 }, { f: 0.6, type: 'cones', lat: 1 }, { f: 0.86, type: 'oil', lat: 0.3 }] },
  movers: [
    { type: 'path', model: 'train', count: 7, gap: 14.6, speed: 32, every: 23, offset: 6, solid: true, warn: true, through: [3], line: [[TRAIN_X, 330, 0.1], [TRAIN_X, -620, 0.1]], r: 2.3, hl: 6.4, tall: 9, hit: 'bounce' },
    { type: 'lane', model: 'traffic', n: 5, dir: 1, speed: 15, lat: [0.5, 0.45], r: 1.6, hl: 2.4, hit: 'bounce' },
    { type: 'lane', model: 'traffic', n: 3, dir: -1, speed: 13, lat: [-0.5], r: 1.6, hl: 2.4, hit: 'bounce' },
  ],
  keepOff: [{ path: [[TRAIN_X, 340], [TRAIN_X, -640]], w: 12 }],
  props: [
    ['cityhall', 0.955, -20, { scale: 0.9 }], ['devil', 0.985, -7, { turn: 0.7 }], ['marquee', 0.06, 9, {}], ['arch', 0.105, 0, { lat: 0, turn: 0, w: 36, text: 'WALNUT ST' }], ['trafficlight', 0.17, 0, { lat: 0, turn: 0, w: 30 }], ['trafficlight', 0.475, 0, { lat: 0, turn: 0, w: 30 }],
    ['crossing', 0.08, 1.2, { turn: 0 }], ['crossing', 0.08, -1.2, { turn: 0 }], ['crossing', 0.487, 1.2, { turn: 0 }], ['crossing', 0.487, -1.2, { turn: 0 }],
  ],
  rows: [
    { p: 'block', from: 0.0, to: 0.93, every: 17.5, side: 0, off: 9, room: 6, opts: [{ text: 'PIZZA', floors: 3, night: true, neon: '#ff4fa3', color: '#8a4a3c' }, { text: '', floors: 5, night: true, color: '#6a5a7a' }, { text: 'JAZZ', floors: 4, night: true, neon: '#3dffd0', color: '#7a5a44' }, { text: 'DINER', floors: 3, night: true, neon: '#ffd23f', color: '#9a5a4a' }, { text: '', floors: 6, night: true, color: '#5a6478' }, { text: 'BOOKS', floors: 3, night: true, neon: '#6fe0ff', color: '#84604a' }, { text: 'HOTEL', floors: 7, night: true, neon: '#ff7a1a', color: '#6f4a50' }, { text: 'GUITARS', floors: 3, night: true, neon: '#b66cff', color: '#7a4a3a' }] },
    { p: 'lamp', from: 0, to: 0.99, every: 38, side: 0, off: 0.8, room: 0.3, opts: [{ h: 7 }] },
  ],
  extra({ THREE: T, group }) {
    const g = PROPS.rails(T, { len: 940 });
    g.rotation.y = Math.PI / 2;
    g.position.set(TRAIN_X, 0.14, -150);
    group.add(g);
    return null;
  },
  signs: [],
  theme: { skyTop: '#0c0a2a', skyBottom: '#3a2060', fog: 0x2a1a48, fogNear: 50, fogFar: 340, stars: true, clouds: false, grassA: '#6a6478', grassB: '#625c70', wall: 'rail', wallA: '#ff4fa3', wallB: '#6fe0ff', tint: 0x9088c8, kartTint: 0xd0c8f4, bannerBg: '#8e44ad', curbA: '#ff4fa3', curbB: '#2b2b45', postColors: [0xff4fa3, 0x6fe0ff, 0xffd23f] },
  decorate: dress,
};
