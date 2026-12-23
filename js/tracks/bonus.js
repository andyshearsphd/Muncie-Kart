// Bonus tracks from the bench: Fieldhouse, Drag Strip Night, Snow Day. Invented layouts.
import { streets } from '../../engine/src/trackdata.js';
import { dress } from '../dress.js';
import { PROPS } from '../props.js';
import { MCCULLOCH } from './mcculloch.js';

export const FIELDHOUSE = {
  id: 'fieldhouse',
  name: 'Fieldhouse',
  short: 'Fieldhouse',
  blurb: 'Sectional night. Around the concourse and across the court',
  bannerText: 'SECTIONAL NIGHT',
  halfWidth: 9.6,
  shoulder: 3,
  laps: 4,
  seed: 161,
  trees: 0,
  posts: false,
  points: streets([[-120, 0], [170, 0], [170, -190], [40, -190], [40, -92], [-60, -92], [-60, -190], [-230, -190], [-230, 0]], 40),
  heights: [[0, 0], [0.2, 0], [0.3, 7], [0.42, 1], [0.6, 1], [0.72, 7], [0.86, 0]],
  surfaces: [[0, 'tile'], [0.4, 'wood'], [0.63, 'tile']],
  autoBank: 6,
  ramps: [{ at: 0.4, len: 12, h: 2.4 }],
  roofs: [{ from: 0, to: 1, h: 30, color: '#4a3a5c', beam: '#2f2440', light: '#fff2c4', over: 24 }],
  items: { boxes: [0.06, 0.36, 0.62, 0.86], pads: [{ f: 0.15, lat: 0 }, { f: 0.37, lat: 0 }, { f: 0.8, lat: 0.3 }], coins: [0.1, 0.3, 0.5, 0.74, 0.93], hazards: [{ f: 0.24, type: 'cones', lat: 1 }, { f: 0.7, type: 'cones', lat: -1 }] },
  movers: [
    { type: 'lane', model: 'basketball', n: 4, dir: -1, speed: 13, lat: [0.5, -0.5, 0.1, -0.2], bob: 1.6, r: 2, tall: 3.6, hit: 'bounce' },
    { type: 'path', model: 'student', count: 5, gap: 2.6, speed: 4.5, path: [[0.2, -14], [0.2, 14]], r: 0.9, tall: 2.2, bob: 0.25, hit: 'slow' },
  ],
  props: [['hoop', 0.46, 0, { lat: -15, turn: 0.5 }], ['hoop', 0.56, 0, { lat: 15, turn: -0.5 }], ['scoreboard', 0.5, 14, { text: 'BEARCATS 64 62' }], ['arch', 0.39, 0, { lat: 0, turn: 0, w: 32, text: 'HOME OF THE BEARCATS' }], ['sign', 0.02, 3, { text: 'POPCORN $1', turn: 0 }]],
  rows: [{ p: 'stands', from: 0.41, to: 0.63, every: 44, side: 0, off: 6, room: 3 }, { p: 'stands', from: 0.02, to: 0.36, every: 46, side: -1, off: 6, room: 4 }, { p: 'storefront', from: 0.66, to: 0.98, every: 24, side: 0, off: 5, room: 3, opts: [{ text: 'POPCORN', color: '#e63946' }, { text: 'PROGRAMS', color: '#8e44ad' }, { text: 'NACHOS', color: '#ff9f1c' }, { text: 'TROPHY CASE', color: '#2f5f9e' }] }, { p: 'crowd', from: 0.02, to: 0.98, every: 40, side: 1, off: 2.4, room: 1.5 }],
  signs: [],
  theme: { skyTop: '#241a34', skyBottom: '#4a3a5c', fog: 0x4a3a5c, fogNear: 80, fogFar: 380, clouds: false, grassA: '#8a7a9a', grassB: '#80708f', wallA: '#8e44ad', wallB: '#ffffff', tileA: '#efe6f5', tileB: '#a98ac0', bannerBg: '#8e44ad' },
  decorate: dress,
};

export const DRAGSTRIP = {
  id: 'dragstrip',
  name: 'Drag Strip Night',
  short: 'Drag Strip Night',
  pin: 'Drag Strip',
  blurb: 'Nearly all straightaway, with jet cars',
  bannerText: 'NIGHT OF FIRE',
  halfWidth: 13,
  laps: 3,
  seed: 172,
  trees: 90,
  postGap: 14,
  points: [[-420, 0], [-250, 0], [-60, 0], [140, 0], [330, 0], [440, -26], [480, -86], [440, -146], [330, -170], [140, -166], [-60, -170], [-250, -166], [-420, -172], [-526, -146], [-566, -86], [-526, -26]],
  heights: [[0, 0], [0.3, 0], [0.62, 4], [0.8, 0]],
  banks: [{ at: 0.42, deg: 15, len: 260 }, { at: 0.93, deg: 15, len: 260 }],
  items: { boxes: [0.09, 0.3, 0.54, 0.78], pads: [{ f: 0.05, lat: -0.5 }, { f: 0.13, lat: 0.5 }, { f: 0.21, lat: -0.5 }, { f: 0.29, lat: 0.5 }, { f: 0.6, lat: 0 }, { f: 0.7, lat: 0.4 }], coins: [0.07, 0.17, 0.25, 0.5, 0.66, 0.84], hazards: [{ f: 0.58, type: 'cones', lat: 1 }, { f: 0.74, type: 'oil', lat: -0.3 }] },
  ramps: [{ at: 0.64, len: 15, h: 3.4 }],
  movers: [
    { type: 'lane', model: 'jetcar', n: 2, dir: 1, speed: 78, lat: [0.62, -0.62], range: [0.02, 0.36], r: 1.6, hl: 4.5, tall: 3, hit: 'spin', warn: false },
    { type: 'lane', model: 'jetcar', n: 1, dir: 1, speed: 72, lat: [0], range: [0.52, 0.84], r: 1.6, hl: 4.5, tall: 3, hit: 'spin' },
    { type: 'beat', model: 'jet', anim: 'jet', at: 0.34, lat: 1.25, period: 1.8, on: 0.5, r: 1, tall: 1, hit: null }, { type: 'beat', model: 'jet', anim: 'jet', at: 0.34, lat: -1.25, period: 1.8, on: 0.5, r: 1, tall: 1, hit: null },
  ],
  props: [['xmastree', 0.004, 0, { lat: 0, turn: 0, lift: 9.5, scale: 0.7 }], ['arch', 0.33, 0, { lat: 0, turn: 0, w: 42, text: 'FINISH' }], ['pylon', 0.02, -4, { text: '1/4 MILE', turn: 0, color: '#e63946' }]],
  rows: [{ p: 'grandstand', from: 0.02, to: 0.32, every: 64, side: 0, off: 8, opts: [{ w: 50 }] }, { p: 'lightpole', from: 0.0, to: 0.99, every: 90, side: 0, off: 4 }, { p: 'parked', from: 0.52, to: 0.84, every: 34, side: 0, off: 10, turn: -1.57 }],
  signs: ['TIRES', 'NITRO', 'BURN IT', 'HOT DOGS'],
  theme: { skyTop: '#07091e', skyBottom: '#2a2452', fog: 0x1e1a40, fogNear: 90, fogFar: 460, stars: true, clouds: false, grassA: '#4a6a44', grassB: '#44623e', tint: 0xa8a4d8, kartTint: 0xd8d4f8, wallA: '#e63946', bannerBg: '#e63946', curbA: '#ffb020', postColors: [0xff3a3a, 0xffd23f] },
  decorate: dress,
};

export const SNOWDAY = {
  ...MCCULLOCH,
  id: 'snowday',
  name: 'Snow Day',
  short: 'Snow Day',
  blurb: 'McCulloch Park in January. The hill is for sledding now',
  bannerText: 'SNOW DAY',
  seed: 183,
  trees: 330,
  surfaces: [[0, 'snow'], [0.13, 'ice'], [0.24, 'snow'], [0.405, 'ice'], [0.49, 'snow'], [0.7, 'ice'], [0.78, 'snow']],
  ramps: [{ at: 0.118, len: 13, h: 2.3 }, { at: 0.63, len: 12, h: 2.2 }],
  walls: [{ from: 0, to: 1, style: 'block' }],
  signs: ['SLED HILL', 'HOT COCOA', 'SCHOOL IS CLOSED', 'BRRR'],
  movers: [
    { type: 'path', model: 'sled', count: 3, gap: 14, speed: 17, every: 7, path: [[0.07, -40, 0], [0.1, -8, 0], [0.13, 6, 0], [0.18, 36, 0]], r: 1.2, hl: 0.8, tall: 2.4, hit: 'slow' },
    { type: 'lane', model: 'plow', n: 2, dir: 1, speed: 10, lat: [0.45, -0.45], r: 2.2, hl: 3, tall: 5, hit: 'bounce' },
  ],
  theme: { skyTop: '#7fb4e8', skyBottom: '#f4f8ff', fog: 0xeaf2fc, fogNear: 60, fogFar: 340, grassA: '#f6faff', grassB: '#e4eefa', wallA: '#3a8fdc', wallB: '#ffffff', bannerBg: '#3a8fdc', curbA: '#3a8fdc', treeLeaf: ['#a9bcd0', '#dce8f4', '#ffffff'], treeTints: [0xffffff, 0xe4f2ff, 0xf4fbff], tint: 0xf0f4ff, cloud: 0xe8eef8, particles: { n: 420, colors: [0xffffff], size: 0.42, fall: 5.5, drift: 2.5 } },
  decorate(ctx) {
    MCCULLOCH.decorate(ctx);
    const { THREE: T, group, track } = ctx;
    for (const [f, lat] of [[0.02, -22], [0.2, 21], [0.33, -22], [0.55, 21], [0.66, -21], [0.84, 21], [0.94, -22]]) group.add(track.stand(PROPS.snowman(T), f, lat, -Math.sign(lat) * 1.1));
  },
};
