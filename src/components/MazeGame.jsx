import { useEffect, useRef, useState } from "react";
import { mazePosition, mazeStep, mazeSteps, mazes, moveToMazeCell } from "../game/games/maze.js";
import { seededRandom } from "../game/games/seededRandom.js";

export default function MazeGame({ page, seed, onFinish, onReaction }) {
  const [maze] = useState(() => mazes[Math.floor(seededRandom(seed ^ 0x9e3779b9)() * mazes.length)]);
  const start = mazePosition(maze, "S");
  const goal = mazePosition(maze, "G");
  const [position, setPosition] = useState(start);
  const [moved, setMoved] = useState(false);
  const currentCell = useRef(null);
  const pointer = useRef(null);
  const ignoreClick = useRef(false);
  useEffect(() => {
    currentCell.current?.focus({ preventScroll: true });
  }, [position]);

  const move = (next) => {
    if (next === position) return;
    setPosition(next);
    if (next === goal) {
      onFinish("win");
    } else if (!moved) {
      setMoved(true);
      onReaction({ line: page.progressLine, mood: page.progressMood });
    }
  };

  return <div className="maze-game">
    <div className="maze-board" role="group" aria-label="Maze to reach Player 1" onKeyDown={(event) => {
      if (!Object.hasOwn(mazeSteps, event.key)) return;
      event.preventDefault();
      move(mazeStep(maze, position, mazeSteps[event.key]));
    }} onPointerDown={(event) => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer.current = {
        x: event.clientX,
        y: event.clientY,
        cell: event.target.closest("[data-maze-cell]")?.dataset.mazeCell,
        id: event.pointerId,
      };
      ignoreClick.current = false;
    }} onPointerCancel={() => { pointer.current = null; }} onPointerUp={(event) => {
      if (pointer.current?.id !== event.pointerId) return;
      const { x, y, cell } = pointer.current;
      pointer.current = null;
      const dx = event.clientX - x;
      const dy = event.clientY - y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < page.config.swipeThreshold) {
        if (event.pointerType === "touch" && cell !== undefined) {
          ignoreClick.current = true;
          move(moveToMazeCell(maze, position, Number(cell)));
        }
        return;
      }
      ignoreClick.current = true;
      const step = Math.abs(dx) > Math.abs(dy) ? [0, Math.sign(dx)] : [Math.sign(dy), 0];
      move(mazeStep(maze, position, step));
    }}>
      {maze.flatMap((row, y) => [...row].map((cell, x) => {
        const index = y * row.length + x;
        const here = index === position;
        if (cell === "#") return <span className="maze-wall" key={index} aria-hidden="true" />;
        const mark = index === goal ? "P1" : here ? "♥" : "";
        const label = index === goal ? "Player 1, destination" : here ? "Player 2" : "Open space";
        return <button type="button" key={index} ref={here ? currentCell : null}
          className={`maze-cell${here ? " maze-player" : ""}${index === goal ? " maze-goal" : ""}`}
          aria-label={`${label}, row ${y + 1}, column ${x + 1}`} tabIndex={here ? 0 : -1} data-maze-cell={index}
          onClick={(event) => {
            if (!ignoreClick.current || event.detail === 0) move(moveToMazeCell(maze, position, index));
          }}>{mark}</button>;
      }))}
    </div>
    <p>Tap a space next to your heart, swipe, or use the arrow keys.</p>
  </div>;
}
