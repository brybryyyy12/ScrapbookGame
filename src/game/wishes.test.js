import test from "node:test";
import assert from "node:assert/strict";
import { gameReducer, initialState } from "./gameReducer.js";
import { saveProgress, readProgress } from "./storage.js";
import { availableWishToken, combineWishData, findWish, readWishProgress, resetWishesFromQuery, saveWishProgress, useWishToken, wishStorageKey } from "./wishes.js";
import { formatResults } from "./results.js";

function localStore() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

test("only valid secrets grant wishes, and each secret grants them once", () => {
  const empty = readWishProgress(localStore()).data;
  assert.equal(findWish(empty, "unknown"), empty);
  let found = empty;
  for (const id of ["wish1", "wish2", "wish3"]) {
    found = findWish(found, id);
    assert.equal(findWish(found, id), found);
  }
  assert.deepEqual(found.found, ["wish1", "wish2", "wish3"]);
  assert.equal(availableWishToken(found), "wish1:1");
});

test("spending requires a found, unused token and nonblank text", () => {
  const empty = readWishProgress(localStore()).data;
  assert.equal(useWishToken(empty, "wish1:1", "A wish"), empty);
  const found = findWish(empty, "wish1");
  assert.equal(useWishToken(found, "wish2:1", "Wrong token"), found);
  assert.equal(useWishToken(found, "wish1:1", " \n "), found);
  const used = useWishToken(found, "wish1:1", "  Call me ♡ ");
  assert.deepEqual(used.used, [{ tokenId: "wish1:1", text: "Call me ♡" }]);
  assert.equal(useWishToken(used, "wish1:1", "Second attempt"), used);
  assert.equal(availableWishToken(used), undefined);
  assert.deepEqual(combineWishData(used, found), used);
});

test("wish progress survives story replay and new game, and only the paired debug parameters reset it", () => {
  const storage = localStore();
  const state = useWishToken(findWish(readWishProgress(storage).data, "wish1"), "wish1:1", "Call me");
  assert.equal(saveWishProgress(state, storage), true);
  saveProgress(gameReducer(initialState, { type: "RESTART" }), storage);
  saveProgress(gameReducer(initialState, { type: "START" }), storage);
  assert.deepEqual(readWishProgress(storage).data, state);
  assert.equal(resetWishesFromQuery("?resetWishes=1", storage), null);
  assert.equal(resetWishesFromQuery("?dev=1", storage), null);
  assert.deepEqual(readWishProgress(storage).data, state);
  assert.deepEqual(resetWishesFromQuery("?dev=1&resetWishes=1", storage).data, { found: [], used: [] });
  assert.deepEqual(readWishProgress(storage).data, { found: [], used: [] });
  assert.equal(readProgress(storage).screen, "connecting");
});

test("malformed, missing, or denied storage stays usable", () => {
  const storage = localStore();
  assert.deepEqual(readWishProgress(storage).data, { found: [], used: [] });
  storage.setItem(wishStorageKey, "{garbage");
  assert.deepEqual(readWishProgress(storage).data, { found: [], used: [] });
  storage.setItem(wishStorageKey, JSON.stringify({ found: ["wish1", "wish1", "not-real"], used: [
    null, { tokenId: "wish2:1", text: "Unowned" }, { tokenId: "wish1:1", text: " " }, { tokenId: "wish1:1", text: "A wish" },
  ] }));
  assert.deepEqual(readWishProgress(storage).data, { found: ["wish1"], used: [{ tokenId: "wish1:1", text: "A wish" }] });
  storage.setItem("little-adventure-coop-v1", '{"screen":"page","chapterIndex":1,"pageIndex":1,"scores":null}');
  assert.equal(readProgress(storage), null);
  const deny = () => { throw Error("Access denied"); };
  const unavailable = { getItem: deny, setItem: deny, removeItem: deny };
  assert.equal(readWishProgress(unavailable).persistent, false);
  assert.equal(saveWishProgress({ found: [], used: [] }, unavailable), false);
  assert.equal(resetWishesFromQuery("?dev=1&resetWishes=1", unavailable).persistent, false);
});

test("results include memories and used wishes by default, and all three text options are independent", () => {
  const state = {
    ...initialState, ending: "safe",
    memoryCards: [{ id: "ch3-memory1", text: "My saved memory", hasPhoto: true }],
    memoryPhotos: { "ch3-memory1": "data:image/webp;base64,image" },
    freeText: { "ch5-honest": "Optional question" },
  };
  const usedWishes = [{ tokenId: "wish1:1", text: "My used wish" }];
  const regular = formatResults(state, false, { usedWishes });
  assert.match(regular, /My saved memory/);
  assert.match(regular, /My used wish/);
  assert.doesNotMatch(regular, /Optional question|data:image|wish1:1/);
  const excluded = formatResults(state, true, { usedWishes, includeMemories: false, includeWishes: false });
  assert.match(excluded, /Optional question/);
  assert.doesNotMatch(excluded, /My saved memory|My used wish/);
  assert.match(formatResults(state, false, { usedWishes, includeMemories: false }), /My used wish/);
  assert.match(formatResults(state, false, { usedWishes, includeWishes: false }), /My saved memory/);
});
