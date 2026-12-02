import { chapters } from "../data/index.js";
import { initialState } from "./gameReducer.js";
import { endings } from "../data/endingScenes.js";
import { textOnlyMemoryCards } from "./memoryCards.js";
import { gameCatalog } from "../data/gameCatalog.js";
import { sceneEnabled } from "../data/sceneAvailability.js";
import { bonusHeartsFromResults } from "./bonusHearts.js";
import { coupons, couponRewards } from "../data/config.js";
import { lateNightChatVisible } from "../data/chatText.js";
import { addCouponIds, endingRewardIds, gameRewardId } from "./coupons.js";

const key = "little-adventure-coop-v1";
const screens = new Set(["connecting", "lobby", "page", "chapterEnd", "ending", "credits"]);
const couponIds = new Set(coupons.map((coupon) => coupon.id));
const chatChapterIndex = chapters.findIndex((chapter) => chapter.id === "ch5");
const chatPageIndex = chapters[chatChapterIndex].pages.findIndex((page) => page.id === "ch5-chat");

export function readProgress(storage) {
  try {
    const saved = JSON.parse((storage ?? globalThis.localStorage).getItem(key));
    const chapter = chapters[saved?.chapterIndex];
    if (!screens.has(saved?.screen) || !chapter) return null;
    // Older saves used indices from before the new mini-games were inserted.
    const oldPageId = chapter.pages.filter((page) => !gameCatalog[page.gameId]?.added && !page.rewardFor)[saved.pageIndex]?.id;
    let pageIndex = chapter.pages.findIndex((page) => page.id === (saved.pageId ?? oldPageId));
    if (pageIndex < 0) return null;
    if (["ending", "credits"].includes(saved.screen) && !Object.hasOwn(endings, saved.ending)) return null;
    for (const field of ["answers", "scores", "flags", "gameResults", "sliderValues", "rpsRounds"]) {
      if (Object.hasOwn(saved, field) && (!saved[field] || typeof saved[field] !== "object" || Array.isArray(saved[field]))) return null;
    }
    if (Object.hasOwn(saved, "coupons") && !Array.isArray(saved.coupons)) return null;
    if (Object.hasOwn(saved, "redeemedCoupons") && !Array.isArray(saved.redeemedCoupons)) return null;
    if (Object.hasOwn(saved, "playerName") && typeof saved.playerName !== "string") return null;
    const moved = saved.screen === "page" && !sceneEnabled(chapter.pages[pageIndex]);
    if (moved) pageIndex = chapter.pages.findIndex((page, index) => index > pageIndex && sceneEnabled(page));
    if (pageIndex < 0) return null;
    const bonusHearts = bonusHeartsFromResults(saved.gameResults ?? {});
    let earned = (saved.coupons ?? []).filter((id) => couponIds.has(id));
    if (!Object.hasOwn(saved, "redeemedCoupons")) {
      const pastChat = saved.chapterIndex > chatChapterIndex ||
        (saved.chapterIndex === chatChapterIndex && pageIndex > chatPageIndex);
      earned = addCouponIds(earned, [
        gameRewardId("constellation", saved.gameResults?.constellation),
        pastChat && lateNightChatVisible() && couponRewards["ch5-chat"],
        ...(["ending", "credits"].includes(saved.screen) ? endingRewardIds(bonusHearts) : []),
      ]);
    }
    const { pageId, ...rest } = saved;
    return { ...initialState, ...rest, pageIndex, selectedChoiceId: moved ? null : saved.selectedChoiceId ?? null,
      bonusHearts, coupons: earned,
      redeemedCoupons: (saved.redeemedCoupons ?? []).filter((id) => earned.includes(id)),
      freeText: {}, memoryCards: textOnlyMemoryCards(saved.memoryCards), memoryPhotos: {} };
  } catch {
    return null;
  }
}

export function saveProgress(state, storage) {
  try {
    const area = storage ?? globalThis.localStorage;
    if (state.screen === "title") {
      area.removeItem(key);
    } else {
      const { freeText, memoryPhotos, memoryCards, ...saved } = state;
      const pageId = chapters[state.chapterIndex]?.pages[state.pageIndex]?.id;
      area.setItem(key, JSON.stringify({ ...saved, pageId, memoryCards: textOnlyMemoryCards(memoryCards) }));
    }
  } catch {
    // A disabled or full storage area does not interrupt the story.
  }
}
