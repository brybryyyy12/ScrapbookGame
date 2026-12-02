import test from "node:test";
import assert from "node:assert/strict";
import { gameReducer, initialState } from "./gameReducer.js";
import { chapters } from "../data/index.js";

test("final choice keeps the reaction beat before calculating the ending", () => {
  const finalPage = chapters[5].pages.findIndex((page) => page.type === "finalQuestion");
  const start = { ...initialState, screen: "page", chapterIndex: 5, pageIndex: finalPage, scores: { romance: 4, playful: 1, thoughtful: 2 } };
  const choice = { id: "love", points: { romance: 2, playful: 0, thoughtful: 1 } };
  const picked = gameReducer(start, { type: "CHOOSE", pageId: "ch6-final", choice });
  assert.equal(picked.screen, "page");
  assert.equal(picked.selectedChoiceId, "love");
  const finished = gameReducer(picked, { type: "NEXT" });
  assert.equal(finished.screen, "ending");
  assert.equal(finished.ending, "romantic");
});

test("WIN_COUPON is idempotent", () => {
  const once = gameReducer(initialState, { type: "WIN_COUPON", id: "call" });
  const twice = gameReducer(once, { type: "WIN_COUPON", id: "call" });
  assert.deepEqual(twice.coupons, ["call"]);
});

test("conditional routing skips unavailable branches", () => {
  const state = { ...initialState, screen: "page", chapterIndex: 1, pageIndex: 0, answers: { "ch2-day": "movie" } };
  const next = gameReducer(state, { type: "NEXT" });
  assert.equal(next.pageIndex, 1);
});

test("RESTART clears answers, scores, flags, free text and ending", () => {
  const dirty = { ...initialState, screen: "ending", answers: { a: "b" }, scores: { romance: 2, playful: 3, thoughtful: 4 }, flags: { foundEnvelope: true }, freeText: { note: "private" }, gameResults: { rps: "win" }, coupons: ["call"], ending: "secret" };
  assert.deepEqual(gameReducer(dirty, { type: "RESTART" }), initialState);
});
