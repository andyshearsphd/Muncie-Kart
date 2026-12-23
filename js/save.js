// Progress kept on this device: best times, ghosts, cups, bosses and filled potholes.
const KEY = 'muncie-kart-save';
const GHOSTS = 'muncie-kart-ghost-';

const blank = () => ({ v: 1, best: {}, cups: {}, boss: {}, holes: {}, patrol: {}, knockout: {}, speed: 'crosstown', mirror: false, racer: null });
let data = blank();
try {
  const old = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (old && typeof old === 'object') data = { ...data, ...old };
} catch (e) { /* storage can be unavailable */ }

export const save = {
  get data() { return data; },
  write() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  },
  /** Lower is better. Returns true if this beat the old value. */
  best(group, key, value) {
    const old = data[group][key];
    if (old !== undefined && old <= value) return false;
    data[group][key] = value;
    this.write();
    return true;
  },
  /** Fresh start. Used by tests. */
  clear() { data = blank(); this.write(); },
  ghost(key) {
    try { return JSON.parse(localStorage.getItem(GHOSTS + key) || 'null'); } catch (e) { return null; }
  },
  setGhost(key, g) {
    try { localStorage.setItem(GHOSTS + key, JSON.stringify(g)); return true; } catch (e) { return false; }
  },
};
