import { bonus } from "../data/config.js";
import { BONUS_HEART_TOTAL, gameCatalog, isBonusGame } from "../data/gameCatalog.js";

export function addBonusHeart(hearts, id) {
  if (!isBonusGame(id) || hearts.includes(id) ||
      (gameCatalog[id].date && hearts.some((heart) => gameCatalog[heart]?.date))) return hearts;
  return [...hearts, id];
}

export function bonusHeartsFromResults(results) {
  return Object.keys(results).filter((id) => results[id] === "win").reduce(addBonusHeart, []);
}

export function bonusHeartLabel(hearts) {
  return `Bonus hearts: ${hearts.length} / ${BONUS_HEART_TOTAL}`;
}

export function hasBonusHearts(hearts, settings = bonus) {
  return hearts.length >= settings.heartsNeeded;
}

export function bonusNote(hearts, settings = bonus, dev = Boolean(import.meta.env?.DEV)) {
  if (!hasBonusHearts(hearts, settings)) return null;
  const text = settings.text?.trim();
  if (!text || text.toUpperCase().includes("TODO")) {
    return dev ? { title: settings.title, text: "Add your private note in config.js.", placeholder: true } : null;
  }
  return { title: settings.title, text, placeholder: false };
}
