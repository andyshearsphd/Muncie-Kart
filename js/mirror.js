// Mirrored tracks: the same place with left and right swapped.
const neg = (v) => (v === undefined ? undefined : -v);
const flipPts = (pts) => pts?.map(([x, z, ...r]) => [-x, z, ...r]);
const flipLat = (list) => list?.map((e) => (typeof e === 'number' ? e : { ...e, lat: neg(e.lat) }));
const flipSide = (list) => list?.map((e) => ({ ...e, side: neg(e.side) }));

export function mirror(def) {
  const d = { ...def, mirrored: true };
  d.points = flipPts(def.points);
  if (def.branches) d.branches = def.branches.map((b) => ({ ...b, points: flipPts(b.points) }));
  if (def.items) d.items = Object.fromEntries(Object.entries(def.items).map(([k, v]) => [k, flipLat(v)]));
  if (def.banks) d.banks = def.banks.map((b) => ({ ...b, side: neg(b.side) }));
  if (def.push) d.push = def.push.map((p) => ({ ...p, side: neg(p.side) }));
  if (def.water) d.water = def.water.map((w) => (w.path ? { ...w, path: flipPts(w.path) } : { ...w, x: -w.x }));
  if (def.keepOff) d.keepOff = def.keepOff.map((w) => (w.path ? { ...w, path: flipPts(w.path) } : { ...w, x: -w.x }));
  if (def.clearings) d.clearings = def.clearings.map((c) => ({ ...c, lat: neg(c.lat) }));
  if (def.landmarks) d.landmarks = def.landmarks.map((c) => ({ ...c, lat: neg(c.lat) }));
  if (def.signSpots) d.signSpots = flipSide(def.signSpots);
  if (def.crops) d.crops = flipSide(def.crops);
  if (def.rows) d.rows = flipSide(def.rows).map((r) => ({ ...r, turn: r.turn === undefined ? undefined : r.turn }));
  if (def.props) d.props = def.props.map(([n, f, off, o = {}]) => [n, f, neg(off), { ...o, ...(o.lat !== undefined ? { lat: neg(o.lat) } : {}), ...(o.turn !== undefined ? { turn: neg(o.turn) } : {}) }]);
  if (def.movers) {
    d.movers = def.movers.map((m) => ({
      ...m,
      // Traffic keeps to the right side of the road even in the mirror.
      ...(Array.isArray(m.lat) ? { lat: m.model === 'traffic' || m.model === 'car' ? m.lat : m.lat.map(neg) } : m.lat !== undefined ? { lat: neg(m.lat) } : {}),
      ...(m.path ? { path: m.path.map(([f, lat, h]) => [f, -lat, h]) } : {}),
      ...(m.line ? { line: flipPts(m.line) } : {}),
    }));
  }
  // Hand-written decorators place things with track.stand(obj, f, lat, turn). Flip those too.
  if (def.decorate) {
    d.decorate = (ctx) => {
      if (def.props || def.rows) return def.decorate(ctx);
      const t = ctx.track;
      const flipped = Object.create(t);
      flipped.stand = (o, f, lat, turn = 0, lift = 0) => t.stand(o, f, -lat, -turn, lift);
      flipped.at = (f, lat = 0) => t.at(f, -lat);
      return def.decorate({ ...ctx, track: flipped });
    };
  }
  return d;
}
