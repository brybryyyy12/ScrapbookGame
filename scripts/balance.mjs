import assert from "node:assert/strict";
import { chapters } from "../src/data/index.js";
import { couponRewards } from "../src/data/config.js";
import { gameReducer, initialState } from "../src/game/gameReducer.js";
import { MOVES, bestOfThreeResult, resolveRound } from "../src/game/games/rockPaperScissors.js";
import { isBonusGame } from "../src/data/gameCatalog.js";

function play(select, rpsResult, written = false, writeMemory = () => false, bonusResult = "win") {
  let state = { ...initialState, screen: "page" };
  while (state.screen !== "ending") {
    if (state.screen === "chapterEnd") {
      state = gameReducer(state, { type: "NEXT_CHAPTER" });
      continue;
    }
    const page = chapters[state.chapterIndex].pages[state.pageIndex];
    const variant = page.variants?.[state.answers[page.variantFrom]] ?? page.fallback;
    const choices = page.choices ?? variant?.challengeChoices;
    if (choices?.length) state = gameReducer(state, { type: "CHOOSE", pageId: page.id, choice: select(choices) });
    if (page.type === "game") {
      state = gameReducer(state, { type: "GAME_RESULT", gameId: page.gameId,
        result: page.gameId === "rps" ? rpsResult : isBonusGame(page.gameId) ? bonusResult : "win", couponId: couponRewards[page.gameId] });
    }
    if (page.type === "freetext") state = gameReducer(state, { type: "COMPLETE_TEXT", written });
    if (page.type === "memoryCard") state = gameReducer(state, { type: "COMPLETE_MEMORY", text: writeMemory() ? "Test memory" : "" });
    state = gameReducer(state, { type: "NEXT" });
  }
  return state;
}
const bestFor = (category) => (options) => {
  const max = Math.max(...options.map((item) => item.points[category] ?? 0));
  return options.filter((item) => (item.points[category] ?? 0) === max).reduce((best, item) => {
    const other = (choice) => Object.entries(choice.points).filter(([key]) => key !== category).reduce((total, [, value]) => total + value, 0);
    return other(item) < other(best) ? item : best;
  });
};
for (const [category, expected] of Object.entries({ romance: "romantic", playful: "trouble", thoughtful: "safe" })) {
  for (const rpsResult of ["win", "loss"]) {
    for (const wroteMemories of [false, true]) {
      const { ending, scores } = play(bestFor(category), rpsResult, false, () => wroteMemories);
      assert.equal(ending, expected, `${category} maximizing choices after RPS ${rpsResult}, memories written: ${wroteMemories}; got ${ending}`);
      const skipped = play(bestFor(category), rpsResult, false, () => wroteMemories, "skip");
      assert.deepEqual(skipped.scores, scores);
      assert.equal(skipped.ending, ending);
    }
  }
}
let seed = 734921;
const random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
const totals = { romantic: 0, trouble: 0, safe: 0 };
const scoreTotals = { romance: 0, playful: 0, thoughtful: 0 };
for (let i = 0; i < 10000; i++) {
  const rounds = Array.from({ length: 3 }, () => resolveRound("rock", MOVES[Math.floor(random() * MOVES.length)]));
  const { scores, ending } = play((options) => options[Math.floor(random() * options.length)], bestOfThreeResult(rounds), random() < .5, () => random() < .5);
  for (const key of Object.keys(scoreTotals)) scoreTotals[key] += scores[key];
  totals[ending]++;
}
console.log("Random ending distribution (10,000 playthroughs):", totals);
console.log("Average scores:", Object.fromEntries(Object.entries(scoreTotals).map(([key, value]) => [key, (value / 10000).toFixed(2)])));
for (const ending of Object.keys(totals)) assert.ok(totals[ending] >= 1500, `${ending} fell below 15%`);
