import { couponRewards } from "../data/config.js";
import { lateNightChatVisible } from "../data/chatText.js";
import { hasBonusHearts } from "./bonusHearts.js";

export function addCouponIds(coupons, ids) {
  return [...new Set([...coupons, ...ids.filter(Boolean)])];
}

export function gameRewardId(gameId, result, fallback) {
  if (result === "win" || result === "skip") return couponRewards[gameId] ?? fallback;
}

export function endingRewardIds(hearts, chatShown = lateNightChatVisible()) {
  return [
    hasBonusHearts(hearts) ? couponRewards["bonus-hearts"] : null,
    chatShown ? null : couponRewards["ch5-chat"],
  ].filter(Boolean);
}
