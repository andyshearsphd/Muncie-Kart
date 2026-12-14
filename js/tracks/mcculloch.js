// McCulloch Park Soapbox Run. The layout is an original loop, not a map of the real park.
// Points are [x, z] in world units, in driving order. The start line is the first segment.
const BASE = [
  [-60, 0], [60, 0], [160, -10], [230, -50], [250, -120], [210, -175],
  [130, -190], [70, -150], [30, -110], [-20, -130], [-80, -190],
  [-160, -180], [-210, -120], [-200, -50], [-140, -10],
];
const SCALE = 1.35; // longer lap to match the faster karts

export const MCCULLOCH = {
  name: 'McCulloch Park Soapbox Run',
  bannerText: 'SOAPBOX RUN',
  halfWidth: 9.5,
  laps: 3,
  samples: 1000,
  seed: 5,
  trees: 420,
  postGap: 11,
  signs: ['MUNCIE', 'GO HIPPO!', 'SOAPBOX RUN', 'GO!'],
  points: BASE.map(([x, z]) => [x * SCALE, z * SCALE]),
};
