import { boundaries, details } from './boundaries.mjs';

// Approved, bilevel Book One pages from the Adventure Club. Keep all ink,
// outer margins and the invitation / QR panels as they were supplied.
export const sheets = [
  ['When I Am Afraid, I Choose Faith!', 1175, 743],
  ['No Fear Here! Climbing Wall', 838, 1061],
  ['We Always Win in Christ!', 825, 1030],
  ['God Is in Me!', 1153, 750],
].map(([title, panelX, panelY], i) => ({
  id: i + 1, title, panelX, panelY,
  src: new URL('./sheets/digital-coloring-0' + (i + 1) + '.png', import.meta.url).href,
}));

// A boundary blocks travel between pixels. Painting a line of "barrier
// pixels" instead would leave a white hairline when both sides are colored.
const LEFT = 1, TOP = 2, CORNER = 4;
function traceEdges(width, height, lines) {
  const edges = new Uint8Array(width * height);
  function mark(x, y, side) {
    const p = y * width + x;
    edges[p] |= side | CORNER;
    edges[p + (side === LEFT ? width : 1)] |= CORNER;
  }
  // Step along the longer axis. Connect steps at grid corners so no
  // four-way path can slip through a slope in either direction.
  for (const line of lines) {
    for (let i = 0; i + 3 < line.length; i += 2) {
      const [x, y, endX, endY] = line.slice(i, i + 4);
      const steep = Math.abs(endY - y) > Math.abs(endX - x);
      let [u, v, end, last] = steep ? [y, x, endY, endX] : [x, y, endX, endY];
      if (u > end) [u, v, end, last] = [end, last, u, v];
      let offset = v;
      for (let t = u; t < end; t++) {
        if (steep) mark(offset, t, LEFT);
        else mark(t, offset, TOP);
        const next = v + Math.round((t + 1 - u) * (last - v) / (end - u));
        if (next === offset) continue;
        const from = Math.min(offset, next);
        if (steep) mark(from, t + 1, TOP);
        else mark(t + 1, from, LEFT);
        offset = next;
      }
    }
  }
  return edges;
}

function regions({ data, width, height }, { id: sheetId, panelX, panelY }) {
  const count = width * height;
  const edges = traceEdges(width, height, boundaries[sheetId]);
  const labels = new Uint16Array(count);
  const queue = new Uint32Array(count);
  const small = new Map();
  const pending = [];
  const reserved = 65535;
  const savedId = new Uint16Array(reserved + 1);
  let originalId = 0, splitId = reserved, id, tail;
  function add(p, blocked) {
    if (labels[p] || !data[p * 4]) return;
    if (blocked) pending.push(p);
    else {
      labels[p] = id;
      queue[tail++] = p;
    }
  }

  for (let start = 0; start < count; start++) {
    if (labels[start] || !data[start * 4]) continue;
    const protectedArea = start === 0 ||
      (start % width >= panelX && start >= panelY * width);
    // Finish all pieces of one original component before moving on. This
    // keeps every other saved label stable. Old saves had no tap position,
    // so the largest piece inherits the original color after a split.
    originalId++;
    let largest = originalId, size = 0;
    pending.push(start);
    while (pending.length) {
      const seed = pending.pop();
      if (labels[seed]) continue;
      id = seed === start ? originalId : --splitId;
      savedId[id] = id;
      tail = 0;
      add(seed, false);
      for (let head = 0; head < tail; head++) {
        const p = queue[head], x = p % width;
        if (x) add(p - 1, edges[p] & LEFT);
        if (x + 1 < width) add(p + 1, edges[p + 1] & LEFT);
        if (p >= width) add(p - width, edges[p] & TOP);
        if (p + width < count) add(p + width, edges[p + width] & TOP);
      }
      if (tail > size) {
        largest = id;
        size = tail;
      }
      if (protectedArea) {
        for (let j = 0; j < tail; j++) labels[queue[j]] = reserved;
      } else if (tail <= 16) {
        small.set(id, queue.slice(0, tail));
      }
    }
    savedId[largest] = originalId;
    savedId[originalId] = largest;
  }

  // Only absorb small, corner-connected fragments with a single unambiguous
  // parent. No jumps across black pixels, and no joining two larger shapes.
  const visited = new Set();
  for (const first of small.keys()) {
    if (visited.has(first)) continue;
    const group = new Set([first]);
    const parents = new Set();
    for (const part of group) {
      visited.add(part);
      for (const p of small.get(part)) {
        for (const neighbor of [p-width-1, p-width+1, p+width-1, p+width+1]) {
          if (Math.abs(neighbor % width - p % width) !== 1) continue;
          // Never rejoin fragments diagonally across a traced boundary.
          const corner = Math.max(p, neighbor) + (Math.abs(neighbor - p) === width - 1 ? 1 : 0);
          if (edges[corner] & CORNER) continue;
          const next = labels[neighbor];
          if (small.has(next)) group.add(next);
          else if (next && next !== reserved) parents.add(next);
        }
      }
    }
    if (parents.size > 1) continue;
    const owner = parents.size ? parents.values().next().value : first;
    for (const part of group) {
      for (const p of small.get(part)) labels[p] = owner;
    }
  }
  // Apply the reviewed islands after assigning stable save IDs. For old
  // work the main region keeps its color, including when it is erased.
  const owner = new Map();
  for (const [target, ...parts] of details[sheetId]) {
    for (const part of parts) owner.set(part, target);
  }
  for (let id = 1; id < reserved; id++) {
    if (owner.has(savedId[id])) savedId[id] = owner.get(savedId[id]);
  }
  for (let p = 0; p < count; p++) labels[p] = savedId[labels[p]];
  return labels;
}

const validColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

// Store only region/color pairs, so recoloring, undo and restoring a page
// always use the original shape boundaries, independent of existing paint.
export async function openSheet(canvas, id, saved = []) {
  const sheet = sheets.find(s => s.id === Number(id));
  if (!sheet) throw new RangeError('Unknown coloring page.');
  const image = new Image();
  image.src = sheet.src;
  await image.decode();
  const width = canvas.width = image.naturalWidth;
  const height = canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0);
  const frame = context.getImageData(0, 0, width, height);
  const labels = regions(frame, sheet);
  const allowed = new Set(labels);
  allowed.delete(0);
  let colors = new Map();
  const undo = [], redo = [];
  const palette = new Uint32Array(65536);

  function draw() {
    palette.fill(0xffffff);
    for (const [label, hex] of colors) palette[label] = parseInt(hex.slice(1), 16);
    for (let p = 0; p < labels.length; p++) {
      if (!labels[p]) continue;
      const rgb = palette[labels[p]];
      frame.data[p * 4] = rgb >>> 16;
      frame.data[p * 4 + 1] = (rgb >>> 8) & 255;
      frame.data[p * 4 + 2] = rgb & 255;
    }
    context.putImageData(frame, 0, 0);
  }
  function remember() {
    undo.push(new Map(colors));
    if (undo.length > 64) undo.shift();
    redo.length = 0;
  }
  function restore(from, to) {
    if (!from.length) return false;
    to.push(colors);
    colors = from.pop();
    draw();
    return true;
  }
  if (Array.isArray(saved)) {
    for (const pair of saved) {
      if (!Array.isArray(pair)) continue;
      const [label, hex] = pair;
      if (allowed.has(label) && validColor(hex)) colors.set(label, hex.toLowerCase());
    }
    if (colors.size) draw();
  }

  return {
    fill(clientX, clientY, hex) {
      if (!validColor(hex) || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return false;
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return false;
      const x = Math.floor((clientX - box.left) * width / box.width);
      const y = Math.floor((clientY - box.top) * height / box.height);
      if (x < 0 || x >= width || y < 0 || y >= height) return false;
      const label = labels[y * width + x];
      const color = hex.toLowerCase();
      if (!label || color === (colors.get(label) ?? '#ffffff')) return false;
      remember();
      if (color === '#ffffff') colors.delete(label);
      else colors.set(label, color);
      draw();
      return true;
    },
    clear() {
      if (!colors.size) return false;
      remember();
      colors.clear();
      draw();
      return true;
    },
    save: () => [...colors],
    undo: () => restore(undo, redo),
    redo: () => restore(redo, undo),
    get canUndo() { return undo.length > 0; },
    get canRedo() { return redo.length > 0; },
  };
}
