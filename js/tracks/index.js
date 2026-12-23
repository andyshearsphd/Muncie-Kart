// Every track in the game, in menu order.
import { MCCULLOCH } from './mcculloch.js';
import { COUNTY_FAIR } from './countyfair.js';
import { MCGALLIARD, CAMPUS } from './cup1.js';
import { placeLandmarks } from '../props.js';

export const TRACKS = [MCCULLOCH, COUNTY_FAIR, MCGALLIARD, CAMPUS];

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
