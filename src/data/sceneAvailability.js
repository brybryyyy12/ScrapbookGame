import { trivia } from "./config.js";
import { triviaVisible } from "../game/games/trivia.js";
import { lateNightChatVisible } from "./chatText.js";

export function sceneEnabled(page) {
  if (page.id === "ch5-chat" || page.rewardFor === "ch5-chat") return lateNightChatVisible();
  return page.gameId !== "trivia" || triviaVisible(trivia);
}
