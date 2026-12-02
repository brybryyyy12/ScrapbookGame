import test from "node:test";
import assert from "node:assert/strict";
import { bonus, couponRewards, coupons } from "../data/config.js";
import { chapters } from "../data/index.js";
import { lateNightChatVisible } from "../data/chatText.js";
import { endingRewardIds } from "./coupons.js";
import { gameReducer, initialState } from "./gameReducer.js";
import { copyResults, formatCouponRedemption, formatResults } from "./results.js";
import { readProgress, saveProgress } from "./storage.js";

const song = couponRewards.constellation;
const singing = couponRewards["bonus-hearts"];
const bedtime = couponRewards["ch5-chat"];
const possibleHearts = ["connect-signal", "pick-path", "steal-fries", "constellation", "trivia"];

test("Constellation Heart gives its coupon on win or skip, once per run", () => {
  for (const result of ["win", "skip", "loss"]) {
    const action = { type: "GAME_RESULT", gameId: "constellation", result };
    const state = gameReducer(initialState, action);
    assert.deepEqual(state.coupons, result === "loss" ? [] : [song]);
    assert.equal(gameReducer(state, action), state);
  }
  assert.deepEqual(gameReducer(initialState, { type: "GAME_RESULT", gameId: "memory-match", result: "win" }).coupons, []);
});

test("the singing coupon is awarded only at completion and starts at the bonus-heart threshold", () => {
  for (const count of [bonus.heartsNeeded - 1, bonus.heartsNeeded, possibleHearts.length]) {
    const state = { ...initialState, bonusHearts: possibleHearts.slice(0, count) };
    assert.ok(!state.coupons.includes(singing));
    const finished = gameReducer(state, { type: "FINISH" });
    assert.equal(finished.coupons.includes(singing), count >= bonus.heartsNeeded);
    assert.deepEqual(gameReducer(finished, { type: "FINISH" }).coupons, finished.coupons);
    assert.deepEqual(gameReducer(finished, { type: "START" }).coupons, []);
  }
});

test("the bedtime coupon drops on leaving the chat, or at completion when chat is hidden", () => {
  const chapterIndex = chapters.findIndex((chapter) => chapter.id === "ch5");
  const pages = chapters[chapterIndex].pages;
  const pageIndex = pages.findIndex((page) => page.id === "ch5-chat");
  const before = { ...initialState, screen: "page", chapterIndex, pageIndex };
  const next = gameReducer(before, { type: "NEXT" });
  assert.deepEqual(next.coupons, lateNightChatVisible() ? [bedtime] : []);
  const duplicate = gameReducer({ ...next, pageIndex }, { type: "NEXT" });
  assert.deepEqual(duplicate.coupons, next.coupons);
  assert.deepEqual(endingRewardIds([], lateNightChatVisible(false, "Goodnight, baby ♡")), []);
  for (const text of ["", "TODO: write a chat"]) {
    assert.equal(lateNightChatVisible(false, text), false);
    assert.deepEqual(endingRewardIds([], lateNightChatVisible(false, text)), [bedtime]);
  }
  assert.deepEqual(gameReducer(next, { type: "START" }).coupons, []);
  assert.deepEqual(gameReducer(next, { type: "RESTART" }).coupons, []);
});

test("coupon redemption is limited to earned coupons, survives Continue and clears on a new run", () => {
  let saved;
  const storage = { getItem: () => saved, setItem: (_key, value) => { saved = value; } };
  const action = { type: "REDEEM_COUPON", id: song };
  assert.equal(gameReducer(initialState, action), initialState);
  const started = gameReducer(initialState, { type: "START" });
  const won = gameReducer(started, { type: "GAME_RESULT", gameId: "constellation", result: "win" });
  const redeemed = gameReducer(won, action);
  assert.deepEqual(redeemed.redeemedCoupons, [song]);
  assert.deepEqual(redeemed.coupons, [song]);
  assert.equal(gameReducer(redeemed, action), redeemed);
  saveProgress(redeemed, storage);
  const continued = readProgress(storage);
  assert.deepEqual(continued.coupons, [song]);
  assert.deepEqual(continued.redeemedCoupons, [song]);
  assert.deepEqual(gameReducer(continued, { type: "START" }).redeemedCoupons, []);
  assert.deepEqual(gameReducer(continued, { type: "RESTART" }).redeemedCoupons, []);
});

test("older saves keep their story locations, receive earned rewards and drop retired coupons", () => {
  const storage = { getItem: () => JSON.stringify({
    screen: "page", chapterIndex: 4, pageIndex: 4, coupons: ["hug", "food", "call"],
    gameResults: { constellation: "skip" },
  }) };
  const resumed = readProgress(storage);
  assert.equal(chapters[4].pages[resumed.pageIndex].id, lateNightChatVisible() ? "ch5-chat" : "ch5-honest");
  assert.deepEqual(resumed.coupons, ["call", song]);
});

test("coupon messages use the editable title, and copied results include all earned coupons", async (t) => {
  const earned = [song, singing, bedtime];
  const titles = earned.map((id) => coupons.find((coupon) => coupon.id === id).title);
  const text = formatCouponRedemption(titles[0]);
  assert.equal(text, `I'm redeeming: ${titles[0]} ♡`);
  const writeText = t.mock.fn();
  assert.equal(await copyResults(text, { writeText }), true);
  assert.deepEqual(writeText.mock.calls[0].arguments, [text]);
  assert.equal(await copyResults(text, null), false);
  const results = formatResults({ ...initialState, coupons: earned, ending: "safe" });
  for (const title of titles) assert.ok(results.includes(title));
});
