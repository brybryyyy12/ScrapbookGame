export const mazes = [
  ["S..##", "#...#", "..#..", ".###.", "....G"],
  ["S.#..", "..#.#", "#...#", "..#..", ".###G"],
  ["S....", "###.#", ".....", ".#...", "...#G"],
];

export const mazeSteps = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };

export function mazePosition(maze, symbol) {
  for (const [row, cells] of maze.entries()) {
    const column = cells.indexOf(symbol);
    if (column !== -1) return row * maze[0].length + column;
  }
  return -1;
}

export function mazeStep(maze, position, [dy, dx]) {
  const width = maze[0].length;
  const row = Math.floor(position / width) + dy;
  const column = position % width + dx;
  if (Math.abs(dy) + Math.abs(dx) !== 1 || !maze[row]?.[column] || maze[row][column] === "#") return position;
  return row * width + column;
}

export function moveToMazeCell(maze, current, next) {
  const width = maze[0].length;
  return mazeStep(maze, current, [Math.floor(next / width) - Math.floor(current / width), next % width - current % width]);
}

export function mazeSolvable(maze) {
  const start = mazePosition(maze, "S");
  const goal = mazePosition(maze, "G");
  if (start === -1 || goal === -1) return false;
  const visited = new Set([start]);
  for (const current of visited) {
    if (current === goal) return true;
    for (const step of Object.values(mazeSteps)) visited.add(mazeStep(maze, current, step));
  }
  return false;
}
