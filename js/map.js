// The town map on the track menu. The drawing is a stand-in, laid out by rough compass direction,
// until Andy draws the real one. Swap in a picture by setting MAP_IMAGE to its path.
const MAP_IMAGE = null;

// Where each pin sits, in percent of the map. North is up.
const SPOTS = {
  mcculloch: [60, 41], 'county-fair': [38, 41], mcgalliard: [40, 17], campus: [23, 38], prairie: [87, 91], greenway: [77, 50],
  cornbread: [13, 91], mall: [66, 21], shedtown: [36, 79], railyards: [62, 80], whiteriver: [20, 58], gearworks: [40, 64],
  flyingfield: [85, 70], giants: [11, 74], minnetrista: [47, 52], downtown: [58, 63], fieldhouse: [54, 30], dragstrip: [87, 20], snowday: [73, 36], mine: [14, 14],
};

export class TownMap {
  constructor(root, { onPick }) {
    this.root = root;
    this.onPick = onPick;
    this.canvas = document.createElement('canvas');
    this.canvas.width = 900;
    this.canvas.height = 620;
    root.appendChild(this.canvas);
    this.pins = new Map();
    this._draw();
  }

  _draw() {
    const c = this.canvas.getContext('2d');
    const W = 900;
    const H = 620;
    const X = (p) => (p / 100) * W;
    const Y = (p) => (p / 100) * H;
    if (MAP_IMAGE) {
      const im = new Image();
      im.onload = () => c.drawImage(im, 0, 0, W, H);
      im.src = MAP_IMAGE;
      return;
    }
    c.fillStyle = '#cfe3a4';
    c.fillRect(0, 0, W, H);
    // Fields around the edge.
    const field = ['#dfe8a0', '#bfd98c', '#e8dc98', '#c9dd95'];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 11; x++) {
      const edge = x < 2 || x > 8 || y > 6;
      if (!edge && (x * 7 + y * 5) % 6) continue;
      c.fillStyle = field[(x * 3 + y * 5) % 4];
      c.fillRect(x * 84 + 4, y * 80 + 4, 76, 72);
    }
    // City blocks.
    c.fillStyle = '#eadfc8';
    c.beginPath();
    c.roundRect(X(20), Y(12), X(58), Y(74), 40);
    c.fill();
    const roof = ['#d98a6a', '#c9a27a', '#b9c4d2', '#e0b45a', '#cf7f7f'];
    for (let y = 0; y < 17; y++) for (let x = 0; x < 21; x++) {
      if ((x * 13 + y * 7) % 5 === 0) continue;
      c.fillStyle = roof[(x * 5 + y * 3) % 5];
      c.fillRect(X(22) + x * 24, Y(15) + y * 25, 9 + ((x + y) % 3) * 3, 9 + ((x * y) % 3) * 3);
    }
    const stroke = (pts, w, color, dash = []) => {
      c.strokeStyle = color;
      c.lineWidth = w;
      c.lineCap = c.lineJoin = 'round';
      c.setLineDash(dash);
      c.beginPath();
      pts.forEach(([x, y], k) => {
        if (!k) c.moveTo(X(x), Y(y));
        else { const q = pts[k - 1]; c.quadraticCurveTo(X(q[0]), Y(q[1]), X((q[0] + x) / 2), Y((q[1] + y) / 2)); if (k === pts.length - 1) c.lineTo(X(x), Y(y)); }
      });
      c.stroke();
      c.setLineDash([]);
    };
    const roads = [[[0, 18], [100, 18]], [[0, 66], [36, 62], [100, 64]], [[52, 0], [52, 100]], [[30, 6], [31, 60], [28, 100]], [[74, 6], [72, 60], [74, 100]], [[6, 96], [40, 84], [96, 82]], [[8, 40], [92, 40]], [[2, 78], [30, 66], [52, 64]]];
    for (const r of roads) stroke(r, 11, '#8f86a0');
    for (const r of roads) stroke(r, 7, '#ffffff');
    // White River and the reservoir.
    const river = [[100, 58], [86, 52], [74, 58], [64, 46], [54, 46], [44, 56], [34, 50], [24, 56], [12, 50], [0, 56]];
    stroke(river, 22, '#3a7fc0');
    stroke(river, 15, '#6cc0ee');
    c.fillStyle = '#3a7fc0';
    c.beginPath(); c.ellipse(X(93), Y(97), 100, 52, -0.4, 0, 7); c.fill();
    c.fillStyle = '#6cc0ee';
    c.beginPath(); c.ellipse(X(93), Y(97), 93, 46, -0.4, 0, 7); c.fill();
    // Rail line.
    stroke([[0, 88], [40, 74], [64, 72], [100, 34]], 6, '#4a4458');
    stroke([[0, 88], [40, 74], [64, 72], [100, 34]], 3, '#e8e0f0', [7, 7]);
    // Trees.
    for (let k = 0; k < 80; k++) {
      const x = (k * 61) % 900;
      const y = (k * 97) % 620;
      if (x > X(22) && x < X(76) && y > Y(14) && y < Y(84) && k % 4) continue;
      c.fillStyle = '#3f8f4a';
      c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill();
      c.fillStyle = '#6fc06a';
      c.beginPath(); c.arc(x - 2, y - 3, 5, 0, 7); c.fill();
    }
    c.fillStyle = '#3d1a63';
    c.font = 'italic bold 40px Impact, "Arial Black", sans-serif';
    c.fillText('MUNCIE', 22, H - 20);
    c.font = 'bold 26px Impact, "Arial Black", sans-serif';
    c.textAlign = 'center';
    c.fillText('N', W - 30, 62);
    c.beginPath(); c.moveTo(W - 30, 10); c.lineTo(W - 18, 38); c.lineTo(W - 42, 38); c.closePath(); c.fill();
    c.textAlign = 'left';
  }

  /** holes: { trackId: [true, false, ...] } so fixed streets show green. */
  setTracks(list, holes = {}) {
    for (const p of this.pins.values()) p.remove();
    this.pins.clear();
    list.forEach((t, k) => {
      const [x, y] = SPOTS[t.id] || [10 + ((k * 17) % 80), 96];
      const b = document.createElement('button');
      b.className = 'pin';
      if ((holes[t.id] || []).filter(Boolean).length >= 8) b.classList.add('fixed');
      b.style.left = `${x}%`;
      b.style.top = `${y}%`;
      const n = document.createElement('b');
      n.textContent = t.pin || t.short || t.name;
      b.append(n, document.createElement('i'));
      b.addEventListener('click', () => this.onPick(t.id));
      this.root.appendChild(b);
      this.pins.set(t.id, b);
    });
  }

  select(id) {
    for (const [k, b] of this.pins) b.classList.toggle('sel', k === id);
  }
}
