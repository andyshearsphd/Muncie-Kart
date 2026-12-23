// Third cup: Shedtown, Rail Yards, White River Greenway, Gear Works. Invented layouts.
import { streets } from '../../engine/src/trackdata.js';
import { dress } from '../dress.js';
import { PROPS } from '../props.js';

export const SHEDTOWN = {
  id: 'shedtown',
  name: 'Shedtown',
  short: 'Shedtown',
  blurb: 'Tight alleys, lifted trucks, and a jump through a back yard',
  bannerText: 'SHEDTOWN',
  halfWidth: 8,
  shoulder: 3.4,
  laps: 3,
  seed: 81,
  trees: 130,
  postGap: 24,
  points: streets([[-150, 0], [130, 0], [130, -105], [262, -105], [262, -270], [96, -270], [96, -188], [-44, -188], [-44, -300], [-214, -300], [-214, -126], [-306, -126], [-306, 0]], 28),
  heights: [[0, 0], [0.2, 3], [0.38, 6], [0.5, 1], [0.7, 4], [0.9, 0]],
  surfaces: [[0, 'asphalt'], [0.16, 'gravel'], [0.3, 'asphalt'], [0.47, 'dirt'], [0.62, 'asphalt'], [0.78, 'gravel'], [0.9, 'asphalt']],
  ramps: [{ at: 0.575, len: 11, h: 2.2 }],
  branches: [
    { from: 0.29, to: 0.475, halfWidth: 5.8, cpu: 0.5, points: [[246, -166], [206, -196], [160, -192], [122, -216]], surfaces: [[0, 'dirt'], [0.25, 'grass'], [0.7, 'dirt']], heights: [[0.45, 5]], ramps: [{ at: 0.42, len: 12, h: 4 }], wall: 'none' },
    { from: 0.655, to: 0.83, halfWidth: 5.4, cpu: 0.4, points: [[-92, -262], [-130, -222], [-172, -206], [-196, -170]], surfaces: [[0, 'dirt'], [0.3, 'mud'], [0.6, 'dirt']], wall: 'fence' },
  ],
  walls: [{ from: 0, to: 0.16, style: 'block' }, { from: 0.16, to: 0.62, style: 'rail' }, { from: 0.62, to: 0.9, style: 'tires' }],
  items: { boxes: [0.06, 0.26, 0.5, 0.76], pads: [{ f: 0.11, lat: 0.3 }, { f: 0.555, lat: 0 }, { f: 0.95, lat: -0.3 }, { b: 0, f: 0.3, lat: 0 }], coins: [0.2, 0.38, 0.68, 0.88, { b: 0, f: 0.6, lat: 0 }, { b: 1, f: 0.4, lat: 0 }], hazards: [{ f: 0.18, type: 'oil', lat: -0.3 }, { f: 0.36, type: 'cones', lat: 1 }, { f: 0.72, type: 'oil', lat: 0.3 }] },
  movers: [
    { type: 'lane', model: 'liftedtruck', n: 3, dir: 1, speed: 15, lat: [0.5, 0.45], r: 2.1, hl: 2.4, tall: 5, hit: 'bounce' },
    { type: 'lane', model: 'liftedtruck', n: 2, dir: -1, speed: 13, lat: [-0.5], r: 2.1, hl: 2.4, tall: 5, hit: 'bounce' },
    { type: 'path', model: 'dog', count: 2, gap: 5, speed: 10, path: [[0.21, -22], [0.21, 20]], r: 0.8, tall: 1.6, hit: 'slow', bob: 0.45 },
    { type: 'path', model: 'dog', count: 1, speed: 12, path: [[0.88, 22], [0.88, -22]], r: 0.8, tall: 1.6, hit: 'slow', bob: 0.45 },
  ],
  props: [
    ['watertower', 0.98, -40, {}], ['sign', 0.02, -3, { text: 'SHED SALE', turn: 0 }], ['sign', 0.32, 3, { text: 'BEWARE OF DOG', turn: 0, color: '#2b2b33' }], ['sign', 0.64, 3, { text: 'FREE COUCH', turn: 0, color: '#2f8a44' }],
    ['couch', 0.645, 3, {}], ['couch', 0.23, 3, {}], ['stand', 0.07, 9, { text: 'NIGHTCRAWLERS' }],
  ],
  rows: [
    { p: 'house', from: 0.01, to: 0.99, every: 34, side: 0, off: 15, opts: [{ color: '#7fb7d9' }, { color: '#e8d9a0' }, { color: '#c9e0b8' }, { color: '#e0b0a0' }, { color: '#d9d2e8' }] },
    { p: 'shed', from: 0.02, to: 0.98, every: 41, side: 0, off: 5, room: 3, opts: [{ color: '#7a9a6a' }, { color: '#a8703d' }, { color: '#8a5a6a' }, { color: '#6a8aa0' }] },
    { p: 'liftedtruck', from: 0.03, to: 0.97, every: 118, side: 0, off: 7, turn: 0.4, opts: [{ color: '#e63946' }, { color: '#2b2b33' }, { color: '#ff9f1c' }] },
    { p: 'clothesline', from: 0.05, to: 0.95, every: 130, side: 0, off: 9 },
  ],
  extra({ THREE: T, group, track }) {
    // The back yard under the jump: a pool, a trampoline and the fence you clear.
    return yard(T, group, track);
  },
  signs: [],
  theme: { skyTop: '#4aa0f0', skyBottom: '#fff0cf', fog: 0xf4e6c8, grassA: '#a9b85a', grassB: '#9dac50', wall: 'tires', wallA: '#a0522d', wallB: '#c9ced8', bannerBg: '#7a4b24', curbA: '#ff9f1c' },
  decorate: dress,
};

function yard(T, group, track) {
  const B = track.branches[0];
  const spots = [['pool', 0.5, 0, -0.5], ['fence', 0.435, 0, -0.2], ['trampoline', 0.6, 10.5, 0], ['clothesline', 0.66, -11.5, 0], ['shed', 0.34, 11.5, 0]];
  for (const [name, u, lat, lift] of spots) {
    const g = PROPS[name](T, { w: 11 });
    const p = B.at(u, lat);
    g.position.set(p.x, (B.base[p.i] ?? p.y) + lift, p.z);
    g.rotation.y = p.yaw;
    if (name === 'pool') g.scale.set(0.95, 0.5, 0.95);
    group.add(g);
  }
  return null;
}

const RAIL_Z = -112;
export const RAILYARDS = {
  id: 'railyards',
  name: 'Rail Yards',
  short: 'Rail Yards',
  blurb: 'Four crossings, one long train, one open boxcar',
  bannerText: 'RAIL YARDS',
  halfWidth: 9.8,
  laps: 3,
  seed: 92,
  trees: 90,
  postGap: 18,
  points: [[-190, 0], [-80, 2], [50, -2], [170, 2], [262, -34], [286, -112], [262, -196], [170, -238], [70, -224], [4, -176], [-14, -112], [-46, -58], [-112, -62], [-140, -112], [-152, -190], [-214, -252], [-310, -262], [-390, -204], [-404, -112], [-364, -30], [-282, -2]],
  heights: [[0, 0], [0.12, 5], [0.21, 1], [0.27, 0.3], [0.295, 0.3], [0.4, 7], [0.5, 0.3], [0.53, 0.3], [0.565, 1.5], [0.605, 0.3], [0.625, 0.3], [0.74, 6], [0.845, 0.3], [0.87, 0.3], [0.94, 0]],
  surfaces: [[0, 'asphalt'], [0.17, 'gravel'], [0.33, 'asphalt'], [0.44, 'gravel'], [0.64, 'dirt'], [0.78, 'gravel'], [0.9, 'asphalt']],
  autoBank: 5,
  ramps: [{ at: 0.41, len: 13, h: 2.8 }],
  branches: [
    // Through the freight house, over the loading dock.
    { from: 0.3, to: 0.47, halfWidth: 6, cpu: 0.45, points: [[200, -262], [110, -276], [30, -236]], surfaces: [[0, 'wood']], heights: [[0.5, 7]], ramps: [{ at: 0.6, len: 10, h: 2.4 }], wall: 'fence' },
  ],
  items: { boxes: [0.07, 0.3, 0.58, 0.8], pads: [{ f: 0.14, lat: 0 }, { f: 0.37, lat: 0.3 }, { f: 0.95, lat: 0 }, { b: 0, f: 0.45, lat: 0 }], coins: [0.03, 0.35, 0.66, 0.9, { b: 0, f: 0.75, lat: 0 }], hazards: [{ f: 0.62, type: 'oil', lat: -0.2 }, { f: 0.76, type: 'cones', lat: 1 }] },
  movers: [
    // The whole train crosses the road four times. Car four is open on both sides.
    { type: 'path', model: 'train', count: 9, gap: 14.6, speed: 30, every: 30, offset: 8, solid: true, warn: true, through: [4], line: [[560, RAIL_Z, 0.3], [-620, RAIL_Z, 0.3]], r: 2.3, hl: 6.4, tall: 9, hit: 'bounce' },
    { type: 'lane', model: 'traffic', n: 3, dir: 1, speed: 15, lat: [0.5], range: [0.64, 0.82], r: 1.6, hl: 2.4, hit: 'bounce' },
  ],
  keepOff: [{ path: [[-640, RAIL_Z], [580, RAIL_Z]], w: 9 }],
  props: [
    ['elevator', 0.06, -26, {}], ['watertower', 0.4, 34, {}],
    ...[0.274, 0.506, 0.605, 0.847].flatMap((f) => [['crossing', f, 1.5, { turn: 0 }], ['crossing', f, -1.5, { turn: 0 }]]),
  ],
  rows: [
    { p: 'boxcars', from: 0.02, to: 0.17, every: 58, side: 1, off: 13 }, { p: 'boxcars', from: 0.3, to: 0.43, every: 60, side: -1, off: 13 }, { p: 'boxcars', from: 0.64, to: 0.8, every: 62, side: 1, off: 13 },
    { p: 'containers', from: 0.08, to: 0.98, every: 88, side: 0, off: 13 }, { p: 'lamp', from: 0, to: 0.99, every: 70, side: 0, off: 2, opts: [{ arm: true, h: 11 }] },
  ],
  extra({ THREE: T, group }) {
    const g = PROPS.rails(T, { len: 1180 });
    g.position.set(-30, 0.3, RAIL_Z);
    group.add(g);
    return null;
  },
  signs: ['RR XING', 'LOOK BOTH WAYS', 'FRUIT JAR LINE'],
  theme: { skyTop: '#7d92ad', skyBottom: '#e8dccb', fog: 0xdccfc0, fogNear: 80, fogFar: 400, grassA: '#a8a070', grassB: '#9c9466', wallA: '#ffb020', wallB: '#2b2b33', bannerBg: '#2b2b33', curbA: '#ffb020', curbB: '#2b2b33', cloud: 0xd8d4d0, tint: 0xf4e8dc },
  decorate: dress,
};

export const WHITERIVER = {
  id: 'whiteriver',
  name: 'White River Greenway',
  short: 'White River',
  blurb: 'Levee above, river below. You choose',
  bannerText: 'WHITE RIVER',
  halfWidth: 9,
  laps: 3,
  seed: 103,
  trees: 380,
  postGap: 14,
  points: [[-210, 14], [-110, 4], [-10, 16], [90, 4], [190, 10], [284, -18], [336, -92], [318, -178], [240, -226], [140, -232], [40, -254], [-60, -236], [-160, -250], [-262, -226], [-336, -160], [-346, -70], [-290, -6]],
  water: [{ path: [[-640, -140], [-480, -120], [-346, -118], [-220, -96], [-90, -120], [40, -104], [170, -124], [320, -120], [460, -90], [640, -100]], w: 74, y: -2.2 }],
  heights: [[0, 10], [0.15, 11], [0.3, 10], [0.4, 9], [0.5, 11], [0.64, 9], [0.78, 10], [0.9, 9]],
  bridges: [{ from: 0.29, to: 0.385 }, { from: 0.76, to: 0.86 }],
  autoBank: 7,
  surfaces: [[0, 'asphalt'], [0.42, 'gravel'], [0.62, 'asphalt']],
  ramps: [{ at: 0.545, len: 12, h: 2.4 }],
  walls: [{ from: 0.28, to: 0.4, style: 'rail' }, { from: 0.75, to: 0.87, style: 'rail' }],
  branches: [
    { from: 0.015, to: 0.275, halfWidth: 7.6, cpu: 0.5, points: [[-120, -34], [-60, -62], [30, -58], [120, -66], [196, -46]], heights: [[0.25, 0], [0.4, -1.6], [0.6, -1.6], [0.78, 0]], surfaces: [[0, 'dirt'], [0.34, 'water'], [0.64, 'gravel']], ramps: [{ at: 0.33, len: 11, h: 2.6 }], wall: 'none' },
    { from: 0.41, to: 0.715, halfWidth: 7.6, cpu: 0.5, points: [[214, -184], [120, -176], [30, -170], [-60, -180], [-140, -192]], heights: [[0.22, 0], [0.4, -1.6], [0.6, -1.6], [0.8, 1]], surfaces: [[0, 'gravel'], [0.34, 'water'], [0.66, 'dirt']], ramps: [{ at: 0.64, len: 11, h: 2.6 }], wall: 'none' },
  ],
  items: { boxes: [0.1, 0.35, 0.56, 0.82, { b: 0, f: 0.5 }, { b: 1, f: 0.5 }], pads: [{ f: 0.2, lat: 0 }, { f: 0.5, lat: -0.3 }, { f: 0.9, lat: 0.3 }, { b: 0, f: 0.26, lat: 0 }, { b: 1, f: 0.57, lat: 0 }], coins: [0.06, 0.44, 0.7, 0.96, { b: 0, f: 0.42, lat: 0 }, { b: 0, f: 0.7, lat: 0 }, { b: 1, f: 0.42, lat: 0 }, { b: 1, f: 0.75, lat: 0 }], hazards: [{ f: 0.14, type: 'cones', lat: -1 }, { f: 0.66, type: 'oil', lat: 0 }] },
  movers: [
    { type: 'path', model: 'fish', count: 3, gap: 4, speed: 17, every: 3.6, line: [[-20, -96, -3], [-6, -84, 3], [4, -62, 5.5], [14, -44, 3], [24, -30, -3]], r: 1.3, tall: 1.8, hit: 'spin' },
    { type: 'path', model: 'fish', count: 3, gap: 4, speed: 17, every: 4.1, offset: 2, line: [[20, -140, -3], [24, -152, 3], [30, -172, 5.5], [34, -188, 3], [40, -204, -3]], r: 1.3, tall: 1.8, hit: 'spin' },
    { type: 'path', model: 'goose', count: 5, gap: 2.8, speed: 3.4, path: [[0.93, -14], [0.93, 14]], r: 1, tall: 2.6, hit: 'slow', bob: 0.15 },
    { type: 'lane', model: 'bike', n: 4, dir: 1, speed: 13, lat: [0.65], r: 0.9, hl: 0.7, tall: 2.6, hit: 'slow' },
    { type: 'path', model: 'canoe', count: 3, gap: 26, speed: 7, line: [[300, -118, -2], [170, -124, -2], [40, -104, -2], [-90, -120, -2], [-220, -96, -2], [-330, -116, -2]], hit: null, wave: 0.2 },
    { type: 'path', model: 'train', count: 6, gap: 14.6, speed: 24, every: 24, line: [[134, 90, 24.6], [134, -330, 24.6]], hit: null },
  ],
  keepOff: [{ path: [[134, 110], [134, -350]], w: 16 }],
  props: [['cabin', 0.06, 18, {}], ['shelter', 0.6, 20, {}], ['stand', 0.98, 5, { text: 'CANOE RENTAL' }], ['sign', 0.008, -3, { text: 'RIVER TRAIL', turn: 0, color: '#2f7fc0' }], ['sign', 0.4, 3, { text: 'RIVER TRAIL', turn: 0, color: '#2f7fc0' }], ['truss', 0.335, 0, { lat: 0, turn: 0, w: 30, len: 46, color: '#5f8a7a' }], ['truss', 0.81, 0, { lat: 0, turn: 0, w: 30, len: 46, color: '#5f8a7a' }]],
  extra({ THREE: T, group }) {
    // The painted railroad bridge crosses the whole valley, over both roads and the river.
    const deck = PROPS.viaduct(T, { len: 430, h: 24 });
    deck.position.set(134, 0, -118);
    group.add(deck);
    return null;
  },
  crops: [{ kind: 'reeds', b: 0, from: 0.2, to: 0.85, side: -1, rows: 1 }, { kind: 'reeds', b: 1, from: 0.2, to: 0.85, side: 1, rows: 1 }],
  signs: ['LEVEE TOP', 'FISH AT OWN RISK', 'HERON NEST'],
  theme: { skyTop: '#3f9be0', skyBottom: '#d4f1ff', fog: 0xcfeefc, grassA: '#6cc05a', grassB: '#61b450', wall: 'fence', wallA: '#8a9aa8', water: '#5aa88a', bannerBg: '#2f7fc0', curbA: '#2f7fc0', flow: 0.12 },
  decorate: dress,
};

export const GEARWORKS = {
  id: 'gearworks',
  name: 'Gear Works',
  short: 'Gear Works',
  blurb: 'Belts, presses, sparks, and one enormous gear',
  bannerText: 'GEAR WORKS',
  halfWidth: 9.6,
  shoulder: 3.2,
  laps: 3,
  seed: 114,
  trees: 0,
  posts: false,
  points: [[-190, 0], [-70, 0], [50, 0], [130, -6], [200, -26], [236, -96], [200, -166], [130, -190], [50, -190], [-24, -214], [-56, -290], [-30, -364], [-94, -420], [-190, -404], [-232, -330], [-206, -254], [-154, -196], [-152, -124], [-214, -92], [-300, -108], [-356, -62], [-318, -6]],
  heights: [[0, 0], [0.1, 0], [0.33, 0], [0.42, 6], [0.55, 10], [0.68, 3], [0.8, 0]],
  surfaces: [[0, 'metal'], [0.05, 'belt'], [0.13, 'metal'], [0.32, 'asphalt'], [0.44, 'belt'], [0.52, 'metal'], [0.72, 'asphalt'], [0.8, 'belt'], [0.88, 'metal']],
  widths: [[0.14, 9.6], [0.2, 13.5], [0.29, 13.5], [0.33, 9.6]],
  push: [{ from: 0.05, to: 0.13, along: 11 }, { from: 0.44, to: 0.52, along: -9 }, { from: 0.8, to: 0.88, along: 10 }, { from: 0.175, to: 0.3, along: 6 }],
  ramps: [{ at: 0.62, len: 13, h: 2.8 }],
  autoBank: 7,
  hide: [{ from: 0.17, to: 0.31 }],
  open: [{ from: 0.175, to: 0.305 }],
  branches: [
    // Over the catwalk between the furnaces.
    { from: 0.555, to: 0.715, halfWidth: 5.6, cpu: 0.4, points: [[-122, -362], [-150, -312], [-138, -258]], heights: [[0.5, 13]], surfaces: [[0, 'metal']], bridge: true, wall: 'rail' },
  ],
  roofs: [{ from: 0, to: 1, h: 27, color: '#3a3244', beam: '#241e2c', light: '#ffcf7a', over: 26 }],
  items: { boxes: [0.03, 0.31, 0.53, 0.76], pads: [{ f: 0.15, lat: 0 }, { f: 0.4, lat: 0.3 }, { f: 0.94, lat: 0 }, { b: 0, f: 0.6, lat: 0 }], coins: [0.09, 0.22, 0.27, 0.48, 0.84, { b: 0, f: 0.4, lat: 0 }], hazards: [{ f: 0.36, type: 'oil', lat: 0.3 }, { f: 0.74, type: 'oil', lat: -0.3 }] },
  movers: [
    { type: 'beat', model: 'presshead', anim: 'stomp', at: 0.345, lat: 0, period: 3, reach: 11, r: 7.2, tall: 4, hit: 'flat' },
    { type: 'beat', model: 'presshead', anim: 'stomp', at: 0.375, lat: 0, period: 3, phase: 0.45, reach: 11, r: 7.2, tall: 4, hit: 'flat' },
    { type: 'beat', model: 'presshead', anim: 'stomp', at: 0.9, lat: 0, period: 3.4, phase: 0.2, reach: 11, r: 7.2, tall: 4, hit: 'flat' },
    { type: 'beat', model: 'jet', anim: 'jet', at: 0.585, lat: 0.62, period: 2.6, on: 0.45, r: 1.9, tall: 5, hit: 'spin' },
    { type: 'beat', model: 'jet', anim: 'jet', at: 0.605, lat: -0.62, period: 2.6, phase: 0.5, on: 0.45, r: 1.9, tall: 5, hit: 'spin' },
    { type: 'beat', model: 'jet', anim: 'jet', at: 0.75, lat: 0, period: 3, on: 0.4, r: 1.9, tall: 5, hit: 'spin' },
  ],
  props: [
    ['press', 0.345, 0, { lat: 0, turn: 0, w: 27 }], ['press', 0.375, 0, { lat: 0, turn: 0, w: 27 }], ['press', 0.9, 0, { lat: 0, turn: 0, w: 27 }],
    ['furnace', 0.59, 12, {}], ['furnace', 0.7, 12, {}], ['furnace', 0.01, -12, {}], ['sign', 0.17, 3, { text: 'BIG GEAR AHEAD', turn: 0, w: 12, color: '#ff7a1a' }], ['sign', 0.32, -3, { text: 'WATCH YOUR HEAD', turn: 0, w: 12, color: '#e63946' }],
  ],
  rows: [
    { p: 'wallgear', from: 0.32, to: 0.99, every: 84, side: 0, off: 12, opts: [{ r: 9, speed: 0.6 }, { r: 6, speed: -0.9, color: '#c9942a' }, { r: 11, speed: 0.4, color: '#a4aec0' }] },
    { p: 'furnace', from: 0.33, to: 0.14, every: 130, side: 0, off: 14 }, { p: 'pipes', from: 0.33, to: 0.14, every: 72, side: 0, off: 9 }, { p: 'crates', from: 0.33, to: 0.14, every: 58, side: 0, off: 4, room: 2 },
  ],
  extra({ THREE: T, group }) {
    // The road runs around on the teeth of this one.
    const g = PROPS.biggear(T, { r: 116, speed: 0.13 });
    g.position.set(134, 0, -96);
    group.add(g);
    return g.userData.tick;
  },
  signs: [],
  theme: { skyTop: '#1d1826', skyBottom: '#4a3038', fog: 0x3a2a34, fogNear: 50, fogFar: 330, clouds: false, grassA: '#5a5564', grassB: '#524d5c', wall: 'rail', wallA: '#ffb020', wallB: '#2b2b33', tint: 0xffe6cc, kartTint: 0xfff0dc, bannerBg: '#ffb020', bannerText: '#2b2b33', curbA: '#ffb020', curbB: '#2b2b33', road: '#6b6675', particles: { n: 150, colors: [0xff9f1c, 0xffe28a, 0xff5a1a], size: 0.34, fall: -5, drift: 3, height: 22 } },
  decorate: dress,
};
