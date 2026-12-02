import test from "node:test";
import assert from "node:assert/strict";
import { chapters } from "../data/index.js";
import { gameReducer, initialState } from "./gameReducer.js";
import { revealMatchedMemory } from "./games/memoryMatch.js";
import { readProgress, saveProgress } from "./storage.js";

const memoryPages = chapters[2].pages.flatMap((page, index) => page.type === "memoryCard" ? [index] : []);
const openCard = (state, card) => ({ ...state, screen: "page", chapterIndex: 2, pageIndex: memoryPages[card], selectedChoiceId: null });
const keep = (state, text, photo) => gameReducer(state, { type: "COMPLETE_MEMORY", text, photo });

test("writing memories trims text, preserves order, and gives at most two thoughtful points", () => {
  const photo = "data:image/webp;base64,test";
  const first = keep(openCard(initialState, 0), "  First memory  ", photo);
  assert.deepEqual(first.memoryCards, [{ id: "ch3-memory1", text: "First memory", hasPhoto: true }]);
  assert.equal(first.memoryPhotos["ch3-memory1"], photo);
  assert.equal(first.scores.thoughtful, 1);
  assert.equal(keep(first, "Double press"), first);
  const second = keep(openCard(first, 1), "Second memory");
  const third = keep(openCard(second, 2), "X".repeat(300));
  assert.equal(third.scores.thoughtful, 2);
  assert.deepEqual(third.memoryCards.map(({ text }) => text), ["First memory", "Second memory", "X".repeat(280)]);
});

test("skipping or submitting whitespace gives zero points and leaves no photo", () => {
  const skipped = keep(openCard(initialState, 0), " \n ", "data:image/webp;base64,test");
  assert.equal(skipped.selectedChoiceId, "memory-skipped");
  assert.deepEqual(skipped.scores, initialState.scores);
  assert.deepEqual(skipped.memoryCards, []);
  assert.deepEqual(skipped.memoryPhotos, {});
  assert.equal(keep(skipped, "Double press"), skipped);
});

test("only memory text persists, including when reloading on the developed card", () => {
  let stored;
  const storage = { getItem: () => stored, setItem: (_key, value) => { stored = value; } };
  const state = keep(openCard(initialState, 0), "My text", "data:image/webp;base64,private-image");
  saveProgress(state, storage);
  assert.doesNotMatch(stored, /private-image|data:image|memoryPhotos/);
  const resumed = readProgress(storage);
  assert.equal(resumed.selectedChoiceId, "memory-kept");
  assert.deepEqual(resumed.memoryCards, [{ id: "ch3-memory1", text: "My text", hasPhoto: false }]);
  assert.deepEqual(resumed.memoryPhotos, {});
  assert.equal(resumed.scores.thoughtful, 1);
});

test("Memory Match reveals saved memories in order and fills the remaining matches with script lines", () => {
  const first = { id: "ch3-memory1", text: "First", hasPhoto: true };
  const third = { id: "ch3-memory3", text: "Third", hasPhoto: false };
  const cards = [first, third];
  const generic = ["Line one", "Line two"];
  assert.deepEqual(revealMatchedMemory(cards, 0, generic), { card: first });
  assert.deepEqual(revealMatchedMemory(cards, 1, generic), { card: third });
  assert.deepEqual(revealMatchedMemory(cards, 2, generic), { text: "Line one" });
  assert.deepEqual(revealMatchedMemory(cards, 3, generic), { text: "Line two" });
  assert.deepEqual(revealMatchedMemory([], 0, generic), { text: "Line one" });
});
