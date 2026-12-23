// The four cups, and how each mode is described.
export const CUPS = [
  { id: 'c1', name: 'CUP 1', tag: 'Learn the town', tracks: ['mcculloch', 'county-fair', 'mcgalliard', 'campus'], boss: 'bubba', bossTrack: 'county-fair' },
  { id: 'c2', name: 'CUP 2', tag: 'Out of town', tracks: ['prairie', 'greenway', 'cornbread', 'mall'], boss: 'mallcop', bossTrack: 'mall' },
  { id: 'c3', name: 'CUP 3', tag: 'Working town', tracks: ['shedtown', 'railyards', 'whiteriver', 'gearworks'], boss: 'sammy', bossTrack: 'shedtown' },
  { id: 'c4', name: 'CUP 4', tag: 'Legends', tracks: ['flyingfield', 'giants', 'minnetrista', 'downtown'], boss: 'dan', bossTrack: 'downtown' },
];
export const POINTS = [10, 8, 6, 5, 4, 3, 2, 1];

export const SPEEDS = {
  sunday: { name: 'SUNDAY DRIVE', note: 'Slow and friendly', scale: 1.15, difficulty: 0.2 },
  crosstown: { name: 'CROSSTOWN', note: 'The normal speed', scale: 1.4, difficulty: 0.55 },
  crusher: { name: 'ROCK CRUSHER', note: 'Fast and mean', scale: 1.65, difficulty: 0.85 },
};

export const MODES = {
  gp: { name: 'GRAND PRIX', note: 'Four races, points, a podium' },
  single: { name: 'SINGLE RACE', note: 'Any track, eight karts' },
  trial: { name: 'TIME TRIAL', note: 'You against your own ghost' },
  patrol: { name: 'POTHOLE PATROL', note: 'Fill eight potholes and still win' },
  boss: { name: 'BOSS RACE', note: 'One on one with a villain' },
  knockout: { name: 'CROSSTOWN KNOCKOUT', note: 'Last two are out at every gate' },
};

// The knockout run, one lap each, eight karts down to one.
export const KNOCKOUT = [['mcgalliard', 'greenway', 'whiteriver', 'downtown'], ['campus', 'railyards', 'minnetrista', 'downtown'], ['county-fair', 'cornbread', 'gearworks', 'downtown']];
