import { chapters } from "../data/index.js";
import { sceneEnabled } from "../data/sceneAvailability.js";

const pages = chapters.flatMap((chapter) => chapter.pages);
const gamePages = new Map(pages.filter((page) => page.type === "game").map((page) => [page.gameId, page]));

function possible(page, state, activeIndex) {
  if (!sceneEnabled(page)) return false;
  const when = page.when;
  if (!when) return true;
  if (when.answer) {
    const answer = state.answers[when.answer.id];
    return !answer || answer === when.answer.equals;
  }
  if (when.gameResult) {
    const id = when.gameResult.id;
    const result = state.gameResults[id];
    if (result) return (when.gameResult.in ?? [when.gameResult.equals]).includes(result);
    const game = gamePages.get(id);
    return pages.indexOf(page) > activeIndex && game && possible(game, state, activeIndex);
  }
  if (when.coupons === "nonempty") return state.coupons.length > 0 || pages.indexOf(page) > activeIndex;
  return true;
}

export function getProgress(state) {
  const activePage = chapters[state.chapterIndex].pages[state.pageIndex];
  const activeIndex = pages.indexOf(activePage);
  const available = pages.filter((page) => possible(page, state, activeIndex));
  const complete = state.screen === "ending" || state.screen === "credits";
  const scene = complete ? available.length : available.filter((page) => pages.indexOf(page) <= activeIndex).length;
  const distance = complete ? 0 : Math.max(1, Math.round(100 * (available.length - scene) / (available.length - 1)));
  return { scene, total: available.length, distance };
}
