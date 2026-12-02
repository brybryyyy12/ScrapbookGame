import { chapters } from "../data/index.js";

export const maxMemoryLength = 280;
const memoryIds = new Set(chapters.flatMap((chapter) => chapter.pages)
  .filter((page) => page.type === "memoryCard").map((page) => page.id));

export function cleanMemoryText(text) {
  return typeof text === "string" ? text.trim().slice(0, maxMemoryLength).trimEnd() : "";
}

export function textOnlyMemoryCards(cards) {
  if (!Array.isArray(cards)) return [];
  const saved = new Map();
  for (const card of cards) {
    const text = cleanMemoryText(card?.text);
    if (text && memoryIds.has(card.id) && !saved.has(card.id)) {
      saved.set(card.id, { id: card.id, text, hasPhoto: false });
    }
  }
  return [...saved.values()];
}
