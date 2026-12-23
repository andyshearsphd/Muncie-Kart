// Every track in the game, in menu order.
import { MCCULLOCH } from './mcculloch.js';
import { COUNTY_FAIR } from './countyfair.js';
import { MCGALLIARD, CAMPUS } from './cup1.js';
import { PRAIRIE, GREENWAY, CORNBREAD, MALL } from './cup2.js';
import { SHEDTOWN, RAILYARDS, WHITERIVER, GEARWORKS } from './cup3.js';
import { FLYINGFIELD, GIANTS, MINNETRISTA, DOWNTOWN } from './cup4.js';
import { FIELDHOUSE, DRAGSTRIP, SNOWDAY } from './bonus.js';
import { placeLandmarks } from '../props.js';

export const TRACKS = [MCCULLOCH, COUNTY_FAIR, MCGALLIARD, CAMPUS, PRAIRIE, GREENWAY, CORNBREAD, MALL, SHEDTOWN, RAILYARDS, WHITERIVER, GEARWORKS, FLYINGFIELD, GIANTS, MINNETRISTA, DOWNTOWN, FIELDHOUSE, DRAGSTRIP, SNOWDAY];

const KEY = 'muncie-kart-my-track';

/** The track last sent over from track-builder.html on this device, or null. */
export function loadMyTrack() {
  try {
    const def = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!def || !Array.isArray(def.points) || def.points.length < 4) return null;
    return { ...def, id: 'mine', blurb: 'Your track from the builder', decorate: placeLandmarks };
  } catch (e) {
    return null;
  }
}

/** Returns false if the browser would not store it. */
export function saveMyTrack(def) {
  try {
    localStorage.setItem(KEY, JSON.stringify(def));
    return true;
  } catch (e) {
    return false;
  }
}
