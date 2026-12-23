// A song for every track. null is the main theme. See songs.js in the engine for the recipe.
export const SONGS = {
  mcculloch: null,
  'county-fair': { bpm: 138, key: 50, chords: 'I I IV I V IV I V', style: 'country', lead: 'twang', seed: 4, swing: 0.24 },
  mcgalliard: { bpm: 128, key: 52, chords: 'I vi IV V I vi ii V', style: 'boogie', lead: 'chip', seed: 11, swing: 0.3 },
  campus: { bpm: 122, key: 53, chords: 'I V vi IV I V IV V', style: 'march', lead: 'brass', seed: 8, swing: 0.02 },
  prairie: { bpm: 144, key: 52, chords: 'i VII VI VII i VII VI V', minor: true, style: 'surf', lead: 'twang', seed: 3, swing: 0.04 },
  greenway: { bpm: 126, key: 55, chords: 'I iii IV I vi ii IV V', style: 'dream', lead: 'bell', seed: 14, swing: 0.1 },
  cornbread: { bpm: 112, key: 45, chords: 'i i VI V i iv VI V', minor: true, style: 'spooky', lead: 'organ', seed: 6, swing: 0.2 },
  mall: { bpm: 118, key: 48, chords: 'I vi ii V iii vi ii V', style: 'synth', lead: 'chip', seed: 19, swing: 0.08 },
  shedtown: { bpm: 134, key: 45, chords: 'I I IV I V IV I I', style: 'rock', lead: 'growl', seed: 2, swing: 0.1 },
  railyards: { bpm: 140, key: 47, chords: 'i i iv i VI VII i V', minor: true, style: 'country', lead: 'growl', seed: 9, swing: 0.22 },
  whiteriver: { bpm: 124, key: 50, chords: 'I IV vi V I IV ii V', style: 'funk', lead: 'organ', seed: 21, swing: 0.2 },
  gearworks: { bpm: 136, key: 43, chords: 'i i VII i VI VI VII V', minor: true, style: 'factory', lead: 'growl', seed: 7, swing: 0 },
  flyingfield: { bpm: 142, key: 53, chords: 'I V IV V I vi IV V', style: 'rock', lead: 'brass', seed: 16, swing: 0.02 },
  giants: { bpm: 116, key: 45, chords: 'i VII i V VI VII i V', minor: true, style: 'march', lead: 'twang', seed: 12, swing: 0.12 },
  minnetrista: { bpm: 114, key: 55, chords: 'I vi iii IV ii V I V', style: 'dream', lead: 'organ', seed: 5, swing: 0.16 },
  downtown: { bpm: 138, key: 45, chords: 'i VI III VII i VI iv V', minor: true, style: 'synth', lead: 'brass', seed: 10, swing: 0.04 },
  fieldhouse: { bpm: 130, key: 50, chords: 'I IV I V I IV V I', style: 'march', lead: 'brass', seed: 13, swing: 0.1 },
  dragstrip: { bpm: 150, key: 40, chords: 'I I IV IV I I V IV', style: 'rock', lead: 'growl', seed: 18, swing: 0 },
  snowday: { bpm: 120, key: 53, chords: 'I vi IV V iii vi ii V', style: 'dream', lead: 'bell', seed: 22, swing: 0.18 },
  boss: { bpm: 146, key: 41, chords: 'i i VI VII i i iv V', minor: true, style: 'factory', lead: 'brass', seed: 15, swing: 0 },
};
export const songFor = (id) => (id in SONGS ? SONGS[id] : null);
