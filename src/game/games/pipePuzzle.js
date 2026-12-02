// Masks use north, east, south and west in clockwise order.
export const pipeDirections = [
  { bit: 1, dx: 0, dy: -1, name: "north" },
  { bit: 2, dx: 1, dy: 0, name: "east" },
  { bit: 4, dx: 0, dy: 1, name: "south" },
  { bit: 8, dx: -1, dy: 0, name: "west" },
];

export const pipeLayouts = [
  { masks: [6, 10, 12, 9, 5, 3, 3, 10, 9], entry: 3, exit: 5 },
  { masks: [12, 5, 9, 3, 12, 5, 6, 3, 10], entry: 0, exit: 8 },
  { masks: [5, 6, 10, 6, 9, 6, 9, 9, 12], entry: 6, exit: 2 },
];

export function rotatePipe(mask, turns = 1) {
  for (let i = 0; i < turns % 4; i++) mask = ((mask << 1) | (mask >> 3)) & 15;
  return mask;
}

export function connectedPipePath(masks, entry, exit) {
  if (!(masks[entry] & 8) || !(masks[exit] & 2)) return [];
  const queue = [[entry]];
  const visited = new Set([entry]);
  for (const path of queue) {
    const current = path.at(-1);
    if (current === exit) return path;
    for (const [index, { bit, dx, dy }] of pipeDirections.entries()) {
      const column = current % 3 + dx;
      const row = Math.floor(current / 3) + dy;
      if (!(masks[current] & bit) || column < 0 || column > 2 || row < 0 || row > 2) continue;
      const next = row * 3 + column;
      if (!visited.has(next) && (masks[next] & pipeDirections[(index + 2) % 4].bit)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [];
}

export function scramblePipes(layout, random = Math.random) {
  const tiles = layout.masks.map((mask) => rotatePipe(mask, Math.floor(random() * 4)));
  if (connectedPipePath(tiles, layout.entry, layout.exit).length) tiles[layout.entry] = rotatePipe(tiles[layout.entry]);
  return tiles;
}

export function pipeHint(layout, tiles) {
  return connectedPipePath(layout.masks, layout.entry, layout.exit).find((index) => tiles[index] !== layout.masks[index]);
}
