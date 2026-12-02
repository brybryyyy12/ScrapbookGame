import { wishes } from "../data/config.js";
import { wishSecrets } from "../data/wishSecrets.js";

export const wishStorageKey = "little-adventure-wishes-v1";
export const maxWishLength = 300;
const emptyWishes = { found: [], used: [] };

function secretTokens(secret) {
  return Array.from({ length: wishes.tokensFromSecrets }, (_, index) => `${secret}:${index + 1}`);
}

export function availableWishToken(data) {
  return data.found.flatMap(secretTokens).find((id) => !data.used.some((wish) => wish.tokenId === id));
}

export function findWish(data, id) {
  if (!wishSecrets.includes(id) || data.found.includes(id)) return data;
  return { ...data, found: [...data.found, id] };
}

function cleanWishText(value) {
  return typeof value === "string" ? value.trim().slice(0, maxWishLength).trimEnd() : "";
}

export function useWishToken(data, tokenId, value) {
  const text = cleanWishText(value);
  if (!text || !data.found.flatMap(secretTokens).includes(tokenId) || data.used.some((wish) => wish.tokenId === tokenId)) return data;
  return { ...data, used: [...data.used, { tokenId, text }] };
}

export function combineWishData(saved, session) {
  // The saved entry wins if both tabs attempt to use the same token.
  return {
    found: [...new Set([...saved.found, ...session.found])],
    used: [...new Map([...session.used, ...saved.used].map((wish) => [wish.tokenId, wish])).values()],
  };
}

function parseWishProgress(raw) {
  try {
    const parsed = JSON.parse(raw);
    const found = wishSecrets.filter((id) => Array.isArray(parsed?.found) && parsed.found.includes(id));
    const used = new Map();
    for (const wish of Array.isArray(parsed?.used) ? parsed.used : []) {
      const text = cleanWishText(wish?.text);
      const tokenId = wish?.tokenId;
      // Keep spent tokens valid even when the owner later edits tokensFromSecrets.
      if (text && typeof tokenId === "string" && /^wish[123]:[1-9]\d*$/.test(tokenId) &&
          found.includes(tokenId.split(":")[0]) && !used.has(tokenId)) {
        used.set(tokenId, { tokenId, text });
      }
    }
    return { found, used: [...used.values()] };
  } catch {
    return emptyWishes;
  }
}

export function readWishProgress(storage) {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(wishStorageKey);
    return { data: parseWishProgress(raw), persistent: true };
  } catch {
    return { data: emptyWishes, persistent: false };
  }
}

export function saveWishProgress(data, storage) {
  try {
    (storage ?? globalThis.localStorage).setItem(wishStorageKey, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function resetWishesFromQuery(search, storage) {
  const params = new URLSearchParams(search);
  if (params.get("dev") !== "1" || params.get("resetWishes") !== "1") return null;
  try {
    (storage ?? globalThis.localStorage).removeItem(wishStorageKey);
    return { data: emptyWishes, persistent: true };
  } catch {
    return { data: emptyWishes, persistent: false };
  }
}
