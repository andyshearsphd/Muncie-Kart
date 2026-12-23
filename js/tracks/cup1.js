// First cup, second half: McGalliard Strip and University Campus. Invented layouts.
import { streets } from '../../engine/src/trackdata.js';
import { dress } from '../dress.js';
import { PROPS } from '../props.js';

export const MCGALLIARD = {
  id: 'mcgalliard',
  name: 'McGalliard Strip',
  short: 'McGalliard Strip',
  blurb: 'Four lanes, traffic both ways, and a drive-thru',
  bannerText: 'McGALLIARD',
  halfWidth: 10,
  laps: 3,
  seed: 21,
  trees: 60,
  postGap: 16,
  points: streets([[-190, 0], [330, 0, 40], [330, 205, 38], [160, 205, 40], [80, 130, 40], [-110, 130, 40], [-190, 215, 40], [-330, 215, 40], [-330, 0, 40]]),
  widths: [[0.0, 14], [0.27, 14], [0.33, 10], [0.93, 10], [0.98, 14]],
  heights: [[0, 0], [0.1, 0], [0.17, 6], [0.24, 0], [0.45, 2], [0.62, 9], [0.8, 3], [0.95, 0]],
  autoBank: 5,
  ramps: [{ at: 0.655, len: 13, h: 2.8 }],
  branches: [{ from: 0.232, to: 0.455, halfWidth: 6.5, cpu: 0.4, points: [[240, 44], [276, 88], [250, 128], [214, 158]] }],
  items: {
    boxes: [0.06, 0.3, 0.52, 0.78],
    pads: [{ f: 0.13, lat: 0.5 }, { f: 0.62, lat: 0 }, { f: 0.9, lat: -0.3 }, { b: 0, f: 0.72, lat: 0 }],
    coins: [0.1, 0.36, 0.7, 0.86, { b: 0, f: 0.35, lat: 0 }],
    hazards: [{ f: 0.56, type: 'cones', lat: 1 }, { f: 0.84, type: 'oil', lat: 0.2 }],
  },
  movers: [
    { type: 'lane', model: 'traffic', n: 5, dir: 1, speed: 17, lat: [0.3, 0.75], range: [0.05, 0.285], r: 1.6, hl: 2.4, hit: 'bounce' },
    { type: 'lane', model: 'traffic', n: 5, dir: -1, speed: 15, lat: [-0.3, -0.75], range: [0.05, 0.285], r: 1.6, hl: 2.4, hit: 'bounce' },
    { type: 'lane', model: 'car', n: 3, dir: 1, speed: 13, lat: [0.5, -0.5], range: [0.7, 0.93], r: 1.5, hl: 2, hit: 'bounce' },
  ],
  clearings: [{ f: 0.3, lat: 60, r: 70 }],
  props: [
    ['trafficlight', 0.052, 0, { lat: 0, turn: 0, w: 40 }], ['trafficlight', 0.262, 0, { lat: 0, turn: 0, w: 40 }], ['trafficlight', 0.7, 0, { lat: 0, turn: 0, w: 32 }],
    ['gasstation', 0.34, -16, { text: 'GAS N GO' }], ['gasstation', 0.86, -16, { text: 'SPEEDY FUEL', color: '#e63946' }],
    ['watertower', 0.6, 40, {}],
  ],
  rows: [
    { p: 'bigbox', from: 0.02, to: 0.21, every: 74, side: -1, off: 30, opts: [{ text: 'MEGA MART', trim: '#3a8fdc' }, { text: 'SOFA CITY', trim: '#e63946' }, { text: 'PET BARN', trim: '#2fbf71' }, { text: 'BIG LOTTA', trim: '#ff9f1c' }] },
    { p: 'bigbox', from: 0.02, to: 0.17, every: 74, side: 1, off: 30, opts: [{ text: 'HIPPO HARDWARE', trim: '#8e44ad' }, { text: 'TIRE KING', trim: '#2b2b33' }, { text: 'SUPER BUFFET', trim: '#e63946' }] },
    { p: 'parked', from: 0.02, to: 0.2, every: 40, side: 0, off: 11, turn: -1.57 },
    { p: 'pylon', from: 0.03, to: 0.24, every: 62, side: 0, off: 4, turn: 0, opts: [{ text: 'EATS', color: '#e63946' }, { text: 'TACO TOWN', color: '#ff9f1c' }, { text: 'DONUTS', color: '#ff4fa3', h: 12 }, { text: 'MATTRESS', color: '#3a8fdc' }, { text: 'PIZZA', color: '#2fbf71' }, { text: 'TIRES', color: '#2b2b33', h: 12 }, { text: 'CAR WASH', color: '#3a8fdc' }] },
    { p: 'lamp', from: 0.3, to: 0.97, every: 60, side: 1, off: 2, opts: [{ arm: true }] },
    { p: 'bigbox', from: 0.5, to: 0.95, every: 95, side: 0, off: 34, opts: [{ text: 'BOWLING', trim: '#ff4fa3' }, { text: 'FLEA MARKET', trim: '#ff9f1c' }, { text: 'CINEMA 8', trim: '#8e44ad' }, { text: 'STORAGE', trim: '#e63946' }, { text: 'SKATE CITY', trim: '#3a8fdc' }] },
    { p: 'parked', from: 0.5, to: 0.95, every: 60, side: 0, off: 10, turn: -1.57 },
  ],
  extra({ THREE: T, group, track }) {
    // The drive-thru you cut through, halfway down the shortcut.
    const B = track.branches[0];
    const g = PROPS.drivethru(T, { w: 17 });
    const p = B.at(0.47);
    g.position.set(p.x, p.y, p.z);
    g.rotation.y = p.yaw;
    group.add(g);
  },
  theme: { skyTop: '#2f8cff', skyBottom: '#d6eeff', grassA: '#79c95e', grassB: '#6fbf56', wallA: '#e63946', bannerBg: '#e63946' },
  decorate: dress,
};

export const CAMPUS = {
  id: 'campus',
  name: 'University Campus',
  short: 'University Campus',
  blurb: 'Twisty brick, scooters, and Benny',
  bannerText: 'CAMPUS LOOP',
  lastLapBell: true,
  halfWidth: 8.8,
  laps: 3,
  seed: 33,
  trees: 300,
  postGap: 14,
  points: [[0, 0], [90, -2], [170, -34], [196, -104], [140, -160], [66, -160], [16, -214], [50, -286], [144, -306], [250, -286], [326, -216], [336, -112], [306, -6], [330, 90], [276, 166], [180, 172], [108, 122], [26, 136], [-44, 196], [-136, 190], [-190, 122], [-170, 44], [-96, 4]].map(([x, z]) => [x * 0.9, z * 0.9]),
  heights: [[0, 0], [0.12, 0], [0.24, 8], [0.36, 14], [0.5, 6], [0.62, 0], [0.78, 5], [0.9, 0]],
  autoBank: 7,
  surfaces: [[0, 'brick'], [0.44, 'asphalt'], [0.66, 'brick']],
  ramps: [{ at: 0.545, len: 12, h: 2.4 }],
  branches: [{ from: 0.158, to: 0.375, halfWidth: 6.5, cpu: 0.35, points: [[128, -158], [112, -196], [132, -232], [168, -238]], surfaces: [[0, 'grass'], [0.3, 'dirt'], [0.7, 'grass']], ramps: [{ at: 0.55, len: 10, h: 2 }], wall: 'fence' }],
  items: { boxes: [0.05, 0.3, 0.53, 0.76], pads: [{ f: 0.46, lat: 0 }, { f: 0.6, lat: -0.3 }, { f: 0.93, lat: 0.3 }], coins: [0.17, 0.33, 0.66, 0.84, { b: 0, f: 0.6, lat: 0 }], hazards: [{ f: 0.7, type: 'cones', lat: -1 }] },
  movers: [
    { type: 'lane', model: 'scooter', n: 5, dir: 1, speed: 12, lat: [0.6, -0.55, 0.2], range: [0.04, 0.42], r: 0.9, hl: 0.6, tall: 2.4, hit: 'slow' },
    { type: 'lane', model: 'scooter', n: 4, dir: -1, speed: 9, lat: [-0.7, 0.7], range: [0.62, 0.95], r: 0.9, hl: 0.6, tall: 2.4, hit: 'slow' },
    { type: 'path', model: 'student', count: 5, gap: 2.4, speed: 4.2, path: [[0.27, -15], [0.27, 15]], r: 0.9, tall: 2.2, bob: 0.25, hit: 'slow' },
    { type: 'path', model: 'student', count: 4, gap: 2.6, speed: 4.6, path: [[0.72, 15], [0.72, -15]], r: 0.9, tall: 2.2, bob: 0.25, hit: 'slow' },
  ],
  clearings: [{ f: 0.52, lat: -44, r: 26 }, { f: 0.0, lat: -46, r: 22 }],
  props: [
    ['belltower', 0.985, -30, { turn: 0 }], ['benny', 0.505, -24, {}], ['dorm', 0.09, 24, { text: 'LIBRARY' }], ['dorm', 0.33, -22, { text: 'GEOGRAPHY' }], ['fountain', 0.2, -20, {}],
    ['crowd', 0.265, 4, {}], ['crowd', 0.725, -4, {}], ['crowd', 0.03, 4, {}], ['arch', 0.44, 0, { lat: 0, turn: 0, w: 34, text: 'UNIVERSITY', color: '#8f1f2d', glow: false }],
    ['scoreboard', 0.62, 24, { text: 'CARDS 21 0' }],
  ],
  rows: [
    { p: 'dorm', from: 0.03, to: 0.46, every: 78, side: 0, off: 25, opts: [{ text: 'NORTH HALL' }, { text: 'ART BLDG', color: '#c98a68' }, { text: '' }, { text: 'STUDENT CENTER', color: '#a85a48' }] },
    { p: 'dorm', from: 0.6, to: 0.97, every: 82, side: 0, off: 25, opts: [{ text: 'SCIENCE' }, { text: '' , color: '#c98a68' }, { text: 'MUSIC HALL' }, { text: 'SOUTH HALL', color: '#a85a48' }] },
    { p: 'lamp', from: 0, to: 0.999, every: 52, side: 0, off: 2 },
  ],
  signs: ['LIBRARY', 'CLASS OF GO', 'SLOW? NO', 'QUIET ZONE'],
  theme: { skyTop: '#3d9bff', skyBottom: '#ffe9cf', fog: 0xffead2, grassA: '#8fc653', grassB: '#83ba49', wall: 'fence', wallA: '#8f1f2d', bannerBg: '#8f1f2d', treeTints: [0xffa04a, 0xffd23f, 0xe2572b, 0x9fd14a], particles: { n: 120, colors: [0xff9f1c, 0xe2572b, 0xffd23f], size: 0.5, fall: 2.2, drift: 5 } },
  decorate: dress,
};
