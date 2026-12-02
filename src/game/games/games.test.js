import test from "node:test";
import assert from "node:assert/strict";
import { catchExpired, catchTarget, catchWon } from "./catchHearts.js";
import { bestOfThreeResult, rematchOpponentMove, resolveRound } from "./rockPaperScissors.js";
import { allPairsFound, createMemoryDeck, isPair } from "./memoryMatch.js";

test("Catch the Hearts win, loss clock and easy retry target", () => {
  assert.equal(catchWon(12, 12), true);
  assert.equal(catchWon(11, 12), false);
  assert.equal(catchExpired(0), true);
  assert.equal(catchTarget({ target: 12, retryTarget: 8 }), 12);
  assert.equal(catchTarget({ target: 12, retryTarget: 8 }, true), 8);
});

test("RPS resolves rounds, best of three and guaranteed rematch", () => {
  assert.equal(resolveRound("rock", "scissors"), "win");
  assert.equal(resolveRound("rock", "paper"), "loss");
  assert.equal(resolveRound("paper", "paper"), "tie");
  assert.equal(bestOfThreeResult(["win", "loss", "win"]), "win");
  assert.equal(bestOfThreeResult(["loss", "win", "loss"]), "loss");
  for (const move of ["rock", "paper", "scissors"]) assert.equal(resolveRound(move, rematchOpponentMove(move)), "win");
});

test("Memory Match always shuffles six pairs and detects matches/completion", () => {
  const deck = createMemoryDeck(6, () => 0.42);
  assert.equal(deck.length, 12);
  assert.equal(new Set(deck.map((card) => card.pair)).size, 6);
  assert.equal(deck.filter((card) => card.pair === 0).length, 2);
  assert.equal(isPair(deck[0], deck[1]), deck[0].pair === deck[1].pair);
  assert.equal(isPair(deck[0], deck[0]), false);
  assert.equal(allPairsFound(deck, new Set(deck.map((card) => card.id))), true);
  assert.equal(allPairsFound(deck, new Set()), false);
});
