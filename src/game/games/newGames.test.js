import test from "node:test";
import assert from "node:assert/strict";
import { connectStar, constellationComplete, heartStars } from "./constellation.js";
import { connectedPipePath, pipeHint, pipeLayouts, rotatePipe, scramblePipes } from "./pipePuzzle.js";
import { mazes, mazeSolvable, mazeStep, moveToMazeCell } from "./maze.js";
import { seededRandom } from "./seededRandom.js";
import { nextAntSpot, targetFor, targetOutcome } from "./targetGame.js";
import { gradeTrivia, missedTrivia, playableTrivia, triviaOutcome, triviaPassed, triviaVisible, validTrivia } from "./trivia.js";
import { stealFries, dateGames } from "../../data/newGamePages.js";

test("each authored pipe layout connects and every tested scramble stays unsolved and recoverable", () => {
  assert.equal(pipeLayouts.length, 3);
  for (const layout of pipeLayouts) {
    const path = connectedPipePath(layout.masks, layout.entry, layout.exit);
    assert.equal(path[0], layout.entry);
    assert.equal(path.at(-1), layout.exit);
    for (const random of [() => 0, ...[1, 123, 241, 999, 2026].map(seededRandom)]) {
      const tiles = scramblePipes(layout, random);
      assert.deepEqual(connectedPipePath(tiles, layout.entry, layout.exit), []);
      const hint = pipeHint(layout, tiles);
      assert.ok(path.includes(hint));
      assert.notEqual(layout.masks[hint], tiles[hint]);
      const solved = tiles.map((mask, index) => {
        const rotated = [0, 1, 2, 3].map((turn) => rotatePipe(mask, turn));
        assert.ok(rotated.includes(layout.masks[index]));
        return layout.masks[index];
      });
      assert.deepEqual(connectedPipePath(solved, layout.entry, layout.exit), path);
    }
  }
});

test("fries, popcorn and ants use their own timers and easy targets", () => {
  const fries = stealFries.config;
  assert.deepEqual([fries.seconds, targetFor(fries), targetFor(fries, true)], [10, 20, 12]);
  assert.equal(targetOutcome(19, 1, fries), null);
  assert.equal(targetOutcome(19, 0, fries), "expired");
  assert.equal(targetOutcome(20, 0, fries), "win");
  assert.equal(targetOutcome(12, 1, fries, true), "win");
  const [popcorn, ants] = dateGames.map((page) => page.config);
  assert.deepEqual([popcorn.seconds, targetFor(popcorn), targetFor(popcorn, true)], [20, 10, 7]);
  assert.deepEqual([ants.seconds, targetFor(ants), targetFor(ants, true), ants.visibleMs], [20, 12, 8, 1200]);
  assert.equal(targetOutcome(9, 0, popcorn), "expired");
  assert.equal(targetOutcome(8, 2, ants, true), "win");
  assert.equal(nextAntSpot(9, -1, () => 0), 0);
  assert.equal(nextAntSpot(9, 0, () => 0), 1);
  assert.equal(nextAntSpot(9, 8, () => .999), 7);
});

test("trivia requires three correct answers and offers exactly one retry of the missed questions", () => {
  const questions = Array.from({ length: 5 }, (_, index) => ({ q: `Sample ${index}`, choices: ["One", "Two", "Three"], answer: index % 3, right: "Yes", wrong: "Try again" }));
  assert.equal(validTrivia(questions), true);
  assert.equal(playableTrivia(questions), true);
  assert.equal(triviaVisible(questions, false), true);
  assert.equal(validTrivia(questions.slice(1)), false);
  assert.equal(validTrivia([{ ...questions[0], answer: 3 }, ...questions.slice(1)]), false);
  const draft = [{ ...questions[0], q: "TODO: Question" }, ...questions.slice(1)];
  assert.equal(triviaVisible(draft, false), false);
  assert.equal(triviaVisible(draft, true), true);
  assert.equal(triviaVisible([{ ...questions[0], choices: ["One", "TODO", "Three"] }, ...questions.slice(1)], false), false);
  const answers = [0, 1, 1, 1, 0];
  assert.equal(gradeTrivia(questions, answers), 2);
  assert.deepEqual(missedTrivia(questions, answers), [2, 3, 4]);
  assert.equal(triviaPassed(2), false);
  assert.equal(triviaPassed(3), true);
  assert.equal(triviaOutcome(questions, answers, false, 3), "retry");
  assert.equal(triviaOutcome(questions, answers, true, 3), "mercy");
  answers[2] = 2;
  assert.equal(triviaOutcome(questions, answers, true, 3), "win");
});

test("only the next star progresses toward the completed heart", () => {
  const count = heartStars.length;
  assert.equal(connectStar(0, 1, count), 0);
  assert.equal(connectStar(1, 0, count), 1);
  assert.equal(constellationComplete(count - 1, count), false);
  const done = heartStars.reduce((progress, _, index) => connectStar(progress, index, count), 0);
  assert.equal(constellationComplete(done, count), true);
  assert.equal(connectStar(done, count, count), done);
});

test("each 5 by 5 maze is solvable and walls, diagonals and jumps block movement", () => {
  for (const maze of mazes) {
    assert.equal(maze.length, 5);
    assert.ok(maze.every((row) => row.length === 5));
    assert.ok(mazeSolvable(maze));
  }
  assert.equal(mazeSolvable(["S####", "#####", "#####", "#####", "####G"]), false);
  assert.equal(mazeStep(mazes[0], 0, [0, 1]), 1);
  assert.equal(mazeStep(mazes[0], 0, [1, 0]), 0);
  assert.equal(mazeStep(mazes[0], 0, [0, -1]), 0);
  assert.equal(moveToMazeCell(mazes[0], 1, 7), 1);
  assert.equal(moveToMazeCell(mazes[0], 0, 2), 0);
  assert.equal(moveToMazeCell(mazes[0], 1, 0), 0);
});
