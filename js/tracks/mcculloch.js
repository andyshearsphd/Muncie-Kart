// McCulloch Park Soapbox Run. An invented lap: a real downhill off the starting ramp, a banked
// turn at the bottom, the ball diamond infield, then a climb back up through the trees.
// The source drawing is tracks-src/mcculloch-park.kml. Redraw it in Google Earth and import it
// with track-builder.html to replace this layout.
import { PROPS } from '../props.js';

export const MCCULLOCH = {
  id: 'mcculloch',
  name: 'McCulloch Park Soapbox Run',
  short: 'McCulloch Park',
  blurb: 'Coast off the ramp and hang on',
  bannerText: 'SOAPBOX RUN',
  halfWidth: 9.5,
  laps: 3,
  seed: 5,
  trees: 420,
  postGap: 11,
  signs: ['MUNCIE', 'GO HIPPO!', 'SOAPBOX RUN', 'GO!'],
  points: [
    [-190, 0], [-100, 2], [0, 0], [100, -4], [190, -12], [268, -44], [306, -112], [282, -184],
    [208, -222], [126, -204], [66, -150], [-6, -128], [-66, -172], [-128, -238], [-222, -258],
    [-308, -216], [-344, -132], [-322, -52], [-262, -8],
  ],
  heights: [[0.965, 58], [0.02, 58], [0.215, 3], [0.29, 0], [0.5, 1], [0.72, 28], [0.9, 54]],
  banks: [{ at: 0.27, deg: 13, len: 200 }],
  surfaces: [[0, 'asphalt'], [0.405, 'dirt'], [0.49, 'asphalt']],
  ramps: [{ at: 0.118, len: 13, h: 2.3 }],
  walls: [{ from: 0.235, to: 0.375, style: 'hay' }, { from: 0.4, to: 0.495, style: 'fence' }],
  clearings: [
    { f: 0.985, lat: -40, r: 16 }, { f: 0.45, lat: -46, r: 34 }, { f: 0.62, lat: -34, r: 15 }, { f: 0.78, lat: 40, r: 14 },
  ],
  decorate({ THREE: T, group, track }) {
    const put = (g, f, lat, turn = 0, lift = 0) => group.add(track.stand(g, f, lat, turn, lift));
    put(PROPS.startTower(T), 0.985, -40, Math.PI / 2);
    // Racers parked along the start.
    [['#e63946', '34'], ['#3a8fdc', '53'], ['#ffd23f', '58'], ['#2fbf71', '68']].forEach(([color, number], k) => put(PROPS.soapbox(T, { color, number }), 0.006 + k * 0.0055, 21, Math.PI + 0.25));
    for (const f of [0.245, 0.262, 0.285, 0.31, 0.335]) put(PROPS.hay(T), f, 21);
    // The ball diamond the road cuts across.
    put(PROPS.backstop(T), 0.452, -52, 0.9);
    put(PROPS.scoreboard(T), 0.47, 30, -0.5);
    for (const [f, lat] of [[0.405, 24], [0.405, -24], [0.49, 24], [0.49, -24]]) put(PROPS.lightpole(T), f, lat);
    put(PROPS.shelter(T), 0.62, -34, 1.2);
    put(PROPS.shelter(T), 0.78, 40, -1.2);
  },
};
