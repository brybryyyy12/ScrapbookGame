import test from "node:test";
import assert from "node:assert/strict";
import { TOTAL_PAGES, chapters } from "../data/index.js";
import { gameReducer, initialState } from "./gameReducer.js";
import { getProgress } from "./progress.js";
import { readProgress, saveProgress } from "./storage.js";
import { copyResults, formatResults } from "./results.js";
import { couponRewards } from "../data/config.js";
import { lateNightChatVisible } from "../data/chatText.js";

test("co-op starts at full distance and the HUD excludes known skipped branches", () => {
  const connecting = gameReducer(initialState, { type: "START" });
  assert.equal(connecting.screen, "connecting");
  const lobby = gameReducer(connecting, { type: "CONNECTED" });
  const named = gameReducer(lobby, { type: "SET_NAME", name: "Player Two" });
  const ready = gameReducer(named, { type: "READY" });
  assert.equal(ready.playerName, "Player Two");
  assert.deepEqual(getProgress(ready), { scene: 1, total: TOTAL_PAGES, distance: 100 });
  const movie = { ...ready, chapterIndex: 1, pageIndex: 1, answers: { "ch2-day": "movie" } };
  assert.equal(getProgress(movie).total, TOTAL_PAGES - 4);
});

test("every ending awards the grand coupon and the envelope still unlocks the secret ending", () => {
  const finalScene = chapters[5].pages.findIndex((page) => page.type === "finalQuestion");
  const state = { ...initialState, screen: "page", chapterIndex: 5, pageIndex: finalScene, selectedChoiceId: "all" };
  const ending = gameReducer(state, { type: "NEXT" });
  const expected = lateNightChatVisible() ? ["meetup"] : ["meetup", couponRewards["ch5-chat"]];
  assert.deepEqual(ending.coupons, expected);
  assert.equal(getProgress(ending).distance, 0);
  const secret = gameReducer({ ...state, flags: { foundEnvelope: true }, answers: { "ch5-future": "choosing", "ch6-final": "all" } }, { type: "NEXT" });
  assert.equal(secret.ending, "secret");
  assert.deepEqual(secret.coupons, expected);
  assert.equal(gameReducer(secret, { type: "CREDITS" }).screen, "credits");
});

test("local saves restore progress and keep free text in React state only", () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key),
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
  const state = { ...initialState, screen: "page", playerName: "Test Player", freeText: { "ch5-honest": "private" } };
  saveProgress(state, storage);
  assert.equal(values.size, 1);
  assert.ok(![...values.values()][0].includes("private"));
  assert.deepEqual(readProgress(storage), { ...state, freeText: {} });
  saveProgress(initialState, storage);
  assert.equal(readProgress(storage), null);
});

test("blocked storage and missing clipboard are supported", async () => {
  const fail = () => { throw new Error("blocked"); };
  const storage = { getItem: fail, setItem: fail, removeItem: fail };
  assert.equal(readProgress(storage), null);
  assert.doesNotThrow(() => saveProgress({ ...initialState, screen: "page" }, storage));
  assert.doesNotThrow(() => saveProgress(initialState, storage));
  assert.equal(await copyResults("text", null), false);
});

test("completed rock-paper-scissors moves survive Continue and clear on replay", () => {
  let saved;
  const storage = { getItem: () => saved, setItem: (_key, value) => { saved = value; } };
  const pageIndex = chapters[3].pages.findIndex((page) => page.id === "ch4-rps");
  const state = { ...initialState, screen: "page", chapterIndex: 3, pageIndex };
  const rounds = [
    { playerMove: "paper", opponentMove: "rock", outcome: "win" },
    { playerMove: "scissors", opponentMove: "paper", outcome: "win" },
  ];
  const completed = gameReducer(state, { type: "GAME_RESULT", gameId: "rps", result: "win", couponId: "call", rounds });
  saveProgress(completed, storage);
  const continued = readProgress(storage);
  assert.deepEqual(continued.rpsRounds.rps, rounds);
  assert.equal(continued.gameResults.rps, "win");
  assert.equal(gameReducer(continued, { type: "GAME_RESULT", gameId: "rps", result: "loss", rounds: [] }), continued);
  assert.deepEqual(gameReducer(continued, { type: "RESTART" }).rpsRounds, {});
  const { rpsRounds, ...legacy } = continued;
  saved = JSON.stringify({ ...legacy, pageIndex: 3 });
  const oldSave = readProgress(storage);
  assert.deepEqual(oldSave.rpsRounds, {});
  assert.equal(chapters[3].pages[oldSave.pageIndex].id, "ch4-rps");
});

test("results use choice labels and omit private text unless requested", async (t) => {
  const state = { ...initialState, ending: "safe", coupons: ["meetup"], answers: { "ch2-receive": "letter" },
    freeText: { "ch5-honest": "A private question?" } };
  assert.match(formatResults(state), /A handwritten love letter/);
  assert.doesNotMatch(formatResults(state), /A private question/);
  const result = formatResults(state, true);
  assert.match(result, /A private question/);
  const writeText = t.mock.fn();
  assert.equal(await copyResults(result, { writeText }), true);
  assert.deepEqual(writeText.mock.calls[0].arguments, [result]);
});
