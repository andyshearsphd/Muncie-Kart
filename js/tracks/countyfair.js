// County Fair. A wide dirt oval in front of the grandstand, then through the midway and over the
// demolition derby pit. An invented layout, not a map of the real fairgrounds.
import { PROPS } from '../props.js';

export const COUNTY_FAIR = {
  id: 'county-fair',
  name: 'County Fair',
  short: 'County Fair',
  blurb: 'Dirt oval, midway, and a jump over the derby pit',
  bannerText: 'COUNTY FAIR',
  halfWidth: 9,
  laps: 3,
  seed: 12,
  trees: 150,
  postGap: 14,
  signs: ['FUNNEL CAKE', 'DERBY TONIGHT', 'LEMON SHAKE', 'TRACTOR PULL', 'PRIZE HOGS'],
  points: [
    [-60, 0], [40, 0], [130, -2], [206, -22], [262, -74], [276, -142], [242, -206], [168, -244],
    [80, -252], [-20, -252], [-104, -248], [-158, -212], [-150, -160], [-94, -138], [-20, -136],
    [60, -138], [112, -137], [140, -127], [153, -102], [141, -76], [113, -65], [50, -64], [-60, -68], [-160, -70],
    [-212, -68], [-240, -59], [-253, -34], [-241, -10], [-212, -1], [-150, 0],
  ],
  widths: [[0, 13], [0.38, 13], [0.43, 9], [0.86, 9], [0.94, 13]],
  heights: [[0, 0], [0.42, 0], [0.5, 0], [0.56, 0], [0.575, -1.6], [0.59, -1.6], [0.605, 0], [0.7, 0], [0.76, 5], [0.82, 0], [0.95, 0]],
  banks: [{ at: 0.21, deg: 15, len: 330 }],
  surfaces: [[0, 'dirt'], [0.43, 'asphalt'], [0.565, 'mud'], [0.6, 'asphalt'], [0.7, 'gravel'], [0.84, 'dirt']],
  ramps: [{ at: 0.56, len: 16, h: 3.4 }],
  theme: { wall: 'fence', grassA: '#7fd45a', grassB: '#74c750', skyTop: '#1e96ff', skyBottom: '#d8f5ff', fog: 0xd8f5ff },
  walls: [{ from: 0.13, to: 0.3, style: 'tires' }, { from: 0.55, to: 0.61, style: 'tires' }, { from: 0.86, to: 0.95, style: 'hay' }],
  clearings: [
    { f: 0.03, lat: 34, r: 34 }, { f: 0.355, lat: -56, r: 30 }, { f: 0.31, lat: -50, r: 20 }, { f: 0.4, lat: -48, r: 20 },
    { f: 0.47, lat: 30, r: 20 }, { f: 0.51, lat: 28, r: 20 }, { f: 0.9, lat: 38, r: 18 }, { f: 0.7, lat: 0, r: 40 },
  ],
  decorate({ THREE: T, group, track }) {
    const ticks = [];
    const put = (g, f, lat, turn = 0, lift = 0) => {
      group.add(track.stand(g, f, lat, turn, lift));
      if (g.userData.tick) ticks.push(g.userData.tick);
      return g;
    };
    const right = -Math.PI / 2; // face the road from its right side
    const left = Math.PI / 2;
    put(PROPS.grandstand(T, { w: 58 }), 0.032, 27, right);
    for (const f of [0.0, 0.066, 0.2, 0.26, 0.36]) put(PROPS.lightpole(T), f, 23, right);
    put(PROPS.ferris(T), 0.355, -57, left + 0.5);
    put(PROPS.tent(T, { size: 1.3 }), 0.31, -52);
    put(PROPS.tent(T, { colors: ['#8e44ad', '#ffd23f'], size: 1.1 }), 0.4, -50);
    [['LEMON SHAKE', '#ffd23f'], ['FUNNEL CAKE', '#ff9f1c'], ['CORN DOGS', '#e63946'], ['ELEPHANT EARS', '#8fd3f4']].forEach(([text, color], k) => {
      put(PROPS.stand(T, { text, color }), 0.45 + k * 0.021, 21, right + 0.35);
    });
    put(PROPS.tent(T, { colors: ['#2fbf71', '#ffffff'] }), 0.66, 30, right);
    put(PROPS.barn(T), 0.9, 38, right);
    put(PROPS.hay(T), 0.925, 24, right);
    // Demolition derby pit under the jump.
    const paint = ['#3a8fdc', '#e63946', '#ffd23f', '#2fbf71', '#ff9f1c', '#8e44ad'];
    for (let k = 0; k < 6; k++) {
      put(PROPS.wreck(T, { color: paint[k], flip: k % 3 === 2 }), 0.567 + (k % 3) * 0.0085, (k < 3 ? -1 : 1) * 11.4, k * 1.3 + 0.4, 0);
      put(PROPS.wreck(T, { color: paint[(k + 2) % 6] }), 0.562 + (k % 3) * 0.013, (k < 3 ? -1 : 1) * 20, k * 0.9);
    }
    return (dt) => ticks.forEach((t) => t(dt));
  },
};
