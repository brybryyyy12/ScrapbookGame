import { chapters } from "../data/index.js";
import { coupons } from "../data/config.js";
import { endings } from "../data/endingScenes.js";
import { BONUS_HEART_TOTAL } from "../data/gameCatalog.js";

export function formatCouponRedemption(title) {
  return `I'm redeeming: ${title} ♡`;
}

export function formatResults(state, includeQuestion = false, { includeMemories = true, usedWishes = [], includeWishes = true } = {}) {
  const lines = [`Player 2: ${state.playerName}`, `Ending: ${endings[state.ending].title}`];
  lines.push(`Bonus hearts: ${state.bonusHearts.length}/${BONUS_HEART_TOTAL}`);
  const won = coupons.filter((coupon) => state.coupons.includes(coupon.id));
  if (won.length) lines.push(`Coupons: ${won.map((coupon) => coupon.title).join(" · ")}`);
  for (const [pageId, label] of [["ch2-receive", "What I'd love from you"], ["ch3-relive", "My memory pick"], ["ch5-future", "Five years from now"]]) {
    const page = chapters.flatMap((chapter) => chapter.pages).find((page) => page.id === pageId);
    const answer = page?.choices.find((choice) => choice.id === state.answers[pageId]);
    if (answer) lines.push(`${label}: ${answer.label}`);
  }
  const question = state.freeText["ch5-honest"]?.trim();
  if (includeQuestion && question) lines.push(`My question: ${question}`);
  if (includeMemories && state.memoryCards.length) {
    lines.push("My memories ♡", ...state.memoryCards.map((card) => `• ${card.text}`));
  }
  if (includeWishes && usedWishes.length) {
    lines.push("My wishes ♡", ...usedWishes.map((wish) => `• ${wish.text}`));
  }
  return lines.join("\n");
}

export async function copyResults(text, clipboard) {
  try {
    await (clipboard === undefined ? globalThis.navigator.clipboard : clipboard).writeText(text);
    return true;
  } catch {
    return false;
  }
}
