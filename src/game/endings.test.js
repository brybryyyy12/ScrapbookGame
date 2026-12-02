import test from "node:test";
import assert from "node:assert/strict";
import { computeEnding } from "./endings.js";

const state = (scores, answers = {}, foundEnvelope = false) => ({ scores, answers, flags: { foundEnvelope } });
test("each main ending is reachable", () => {
  assert.equal(computeEnding(state({ romance: 5, playful: 1, thoughtful: 2 })), "romantic");
  assert.equal(computeEnding(state({ romance: 1, playful: 5, thoughtful: 2 })), "trouble");
  assert.equal(computeEnding(state({ romance: 1, playful: 2, thoughtful: 5 })), "safe");
});
test("ties resolve romance, then thoughtful, then playful", () => {
  assert.equal(computeEnding(state({ romance: 4, playful: 4, thoughtful: 4 })), "romantic");
  assert.equal(computeEnding(state({ romance: 3, playful: 3, thoughtful: 3 })), "romantic");
  assert.equal(computeEnding(state({ romance: 2, playful: 3, thoughtful: 3 })), "safe");
});
test("secret ending needs all three conditions and overrides scores", () => {
  const scores = { romance: 0, playful: 100, thoughtful: 1 };
  assert.equal(computeEnding(state(scores, { "ch5-future": "choosing", "ch6-final": "all" }, true)), "secret");
  assert.notEqual(computeEnding(state(scores, { "ch5-future": "choosing", "ch6-final": "all" }, false)), "secret");
  assert.notEqual(computeEnding(state(scores, { "ch5-future": "other", "ch6-final": "all" }, true)), "secret");
  assert.notEqual(computeEnding(state(scores, { "ch5-future": "choosing", "ch6-final": "other" }, true)), "secret");
});
