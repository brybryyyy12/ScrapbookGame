import test from "node:test";
import assert from "node:assert/strict";
import { addBonusHeart, bonusNote } from "./bonusHearts.js";
import { gameReducer, initialState } from "./gameReducer.js";
import { readProgress, saveProgress } from "./storage.js";
import { formatResults } from "./results.js";

const finish = (state, gameId, result, couponId) =>
  gameReducer(state, { type: "GAME_RESULT", gameId, result, couponId });

test("wins are the only source of bonus hearts and each game and date route awards at most once", () => {
  const started = gameReducer(initialState, { type: "START", seed: 42 });
  const skipped = finish(started, "catch-hearts", "skip", "gamenight");
  assert.deepEqual(skipped.bonusHearts, []);
  assert.deepEqual(skipped.coupons, ["gamenight"]);
  const won = finish(started, "catch-hearts", "win", "gamenight");
  assert.deepEqual(won.bonusHearts, ["catch-hearts"]);
  assert.deepEqual(won.coupons, ["gamenight"]);
  assert.equal(finish(won, "catch-hearts", "win"), won);
  assert.equal(addBonusHeart(won.bonusHearts, "pick-path"), won.bonusHearts);
  assert.deepEqual(finish(won, "rps", "win").bonusHearts, won.bonusHearts);
  assert.deepEqual(finish(won, "steal-fries", "loss").bonusHearts, won.bonusHearts);
  const fries = finish(won, "steal-fries", "win");
  assert.deepEqual(fries.bonusHearts, ["catch-hearts", "steal-fries"]);
  assert.deepEqual(fries.coupons, won.coupons);
  assert.deepEqual(fries.scores, initialState.scores);
  assert.deepEqual(gameReducer(fries, { type: "START", seed: 88 }).bonusHearts, []);
  assert.deepEqual(gameReducer(fries, { type: "RESTART" }).bonusHearts, []);
});

test("bonus hearts and the puzzle seed survive a reload and appear in copied results", () => {
  let saved;
  const storage = { getItem: () => saved, setItem: (_key, value) => { saved = value; } };
  const state = finish(gameReducer(initialState, { type: "START", seed: 42 }), "connect-signal", "win");
  saveProgress(state, storage);
  assert.deepEqual(JSON.parse(saved).bonusHearts, ["connect-signal"]);
  assert.deepEqual(readProgress(storage).bonusHearts, state.bonusHearts);
  assert.equal(readProgress(storage).puzzleSeed, 42);
  assert.match(formatResults({ ...state, ending: "safe" }), /Bonus hearts: 1\/5/);
});

test("the bonus note unlocks at the configured threshold and drafts are development-only", () => {
  const hearts = ["connect-signal", "pick-path", "steal-fries", "constellation"];
  const finished = { heartsNeeded: 4, title: "Bonus note", text: "I love our little games." };
  assert.equal(bonusNote(hearts.slice(1), finished, false), null);
  assert.deepEqual(bonusNote(hearts, finished, false), { title: "Bonus note", text: finished.text, placeholder: false });
  const draft = { ...finished, text: "TODO: Write a note" };
  assert.equal(bonusNote(hearts, draft, false), null);
  assert.equal(bonusNote(hearts, draft, true).placeholder, true);
  assert.doesNotMatch(bonusNote(hearts, draft, true).text, /TODO/);
});
