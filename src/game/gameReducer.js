import { chapters } from "../data/index.js";
import { computeEnding } from "./endings.js";
import { couponRewards, her } from "../data/config.js";
import { cleanMemoryText } from "./memoryCards.js";
import { sceneEnabled } from "../data/sceneAvailability.js";
import { addBonusHeart } from "./bonusHearts.js";
import { addCouponIds, endingRewardIds, gameRewardId } from "./coupons.js";

export const initialState = {
  screen: "title",
  chapterIndex: 0,
  pageIndex: 0,
  // answers[pageId] = choiceId  (kept so Chapter 6 can reveal earlier answers)
  answers: {},
  scores: { romance: 0, playful: 0, thoughtful: 0 },
  // the choice currently showing its reaction on the open page (null = unanswered)
  selectedChoiceId: null,
  flags: { foundEnvelope: false },
  freeText: {},
  gameResults: {},
  bonusHearts: [],
  puzzleSeed: 0,
  rpsRounds: {},
  coupons: [],
  redeemedCoupons: [],
  ending: null,
  playerName: her.nickname,
  sliderValues: {},
  memoryCards: [],
  memoryPhotos: {},
};

function pageAvailable(page, state) {
  if (!sceneEnabled(page)) return false;
  const when = page.when;
  if (!when) return true;
  if (when.answer && state.answers[when.answer.id] !== when.answer.equals) return false;
  if (when.gameResult) {
    const result = state.gameResults[when.gameResult.id];
    const allowed = when.gameResult.in ?? [when.gameResult.equals];
    if (!allowed.includes(result)) return false;
  }
  if (when.coupons === "nonempty" && state.coupons.length === 0) return false;
  return true;
}

function nextAvailableIndex(pages, from, state) {
  for (let index = from; index < pages.length; index++) if (pageAvailable(pages[index], state)) return index;
  return -1;
}

export function gameReducer(state, action) {
  switch (action.type) {
    case "START":
      return { ...initialState, screen: "connecting", puzzleSeed: action.seed ?? 0 };

    case "CONNECTED":
      return state.screen === "connecting" ? { ...state, screen: "lobby" } : state;

    case "SET_NAME":
      return { ...state, playerName: action.name.slice(0, 16) };

    case "READY":
      return state.screen === "lobby" ? { ...state, screen: "page", playerName: state.playerName.trim() || her.nickname } : state;

    case "RESUME":
      return state.screen === "title" ? action.state : state;

    case "CREDITS":
      return state.screen === "ending" ? { ...state, screen: "credits" } : state;

    case "CHOOSE": {
      if (state.selectedChoiceId) return state; // already answered, ignore double taps
      const { pageId, choice } = action;
      const next = {
        ...state,
        selectedChoiceId: choice.id,
        answers: { ...state.answers, [pageId]: choice.id },
        sliderValues: action.value === undefined ? state.sliderValues : { ...state.sliderValues, [pageId]: action.value },
        scores: {
          romance: state.scores.romance + (choice.points?.romance ?? 0),
          playful: state.scores.playful + (choice.points?.playful ?? 0),
          thoughtful: state.scores.thoughtful + (choice.points?.thoughtful ?? 0),
        },
      };
      return next;
    }

    case "FLAG":
      return { ...state, flags: { ...state.flags, [action.name]: Boolean(action.value) } };

    case "GAME_RESULT": {
      if (state.gameResults[action.gameId]) return state;
      const gameResults = { ...state.gameResults, [action.gameId]: action.result };
      const earned = gameRewardId(action.gameId, action.result, action.couponId);
      const rpsRounds = action.rounds ? { ...state.rpsRounds, [action.gameId]: action.rounds } : state.rpsRounds;
      const bonusHearts = action.result === "win" ? addBonusHeart(state.bonusHearts, action.gameId) : state.bonusHearts;
      return { ...state, gameResults, rpsRounds, bonusHearts, coupons: addCouponIds(state.coupons, [earned]) };
    }

    case "WIN_COUPON":
      return { ...state, coupons: addCouponIds(state.coupons, [action.id]) };

    case "REDEEM_COUPON":
      if (!state.coupons.includes(action.id) || state.redeemedCoupons.includes(action.id)) return state;
      return { ...state, redeemedCoupons: [...state.redeemedCoupons, action.id] };

    case "SET_TEXT":
      return { ...state, freeText: { ...state.freeText, [action.pageId]: action.value } };

    case "COMPLETE_TEXT":
      if (state.selectedChoiceId) return state;
      return { ...state, selectedChoiceId: action.written ? "written" : "skipped", scores: { ...state.scores, thoughtful: state.scores.thoughtful + (action.written ? 1 : 0) } };

    case "COMPLETE_MEMORY": {
      const page = chapters[state.chapterIndex]?.pages[state.pageIndex];
      if (state.screen !== "page" || page?.type !== "memoryCard" || state.selectedChoiceId) return state;
      const text = cleanMemoryText(action.text);
      if (!text) return { ...state, selectedChoiceId: "memory-skipped" };
      if (state.memoryCards.some((card) => card.id === page.id)) return { ...state, selectedChoiceId: "memory-kept" };

      return {
        ...state,
        selectedChoiceId: "memory-kept",
        memoryCards: [...state.memoryCards, { id: page.id, text, hasPhoto: Boolean(action.photo) }],
        memoryPhotos: action.photo ? { ...state.memoryPhotos, [page.id]: action.photo } : state.memoryPhotos,
        scores: { ...state.scores, thoughtful: state.scores.thoughtful + (state.memoryCards.length < 2 ? 1 : 0) },
      };
    }

    case "FINISH":
      {
        const ending = computeEnding(state);
        const coupons = addCouponIds(state.coupons, ["meetup", ...endingRewardIds(state.bonusHearts)]);
        return { ...state, ending, screen: "ending", selectedChoiceId: null, coupons };
      }

    case "NEXT": {
      if (state.screen !== "page") return state;
      const chapter = chapters[state.chapterIndex];
      const page = chapter.pages[state.pageIndex];
      if (page?.type === "finalQuestion" && state.selectedChoiceId) {
        return gameReducer(state, { type: "FINISH" });
      }
      const nextIndex = nextAvailableIndex(chapter.pages, state.pageIndex + 1, state);
      const coupons = page?.id === "ch5-chat" && sceneEnabled(page)
        ? addCouponIds(state.coupons, [couponRewards[page.id]])
        : state.coupons;
      if (nextIndex >= 0) return { ...state, pageIndex: nextIndex, selectedChoiceId: null, coupons };
      return { ...state, screen: "chapterEnd", selectedChoiceId: null };
    }

    case "NEXT_CHAPTER": {
      if (state.screen !== "chapterEnd") return state;
      const hasNext = state.chapterIndex < chapters.length - 1;
      if (!hasNext) return state;
      const chapterIndex = state.chapterIndex + 1;
      const pageIndex = nextAvailableIndex(chapters[chapterIndex].pages, 0, state);
      return { ...state, screen: "page", chapterIndex, pageIndex, selectedChoiceId: null };
    }

    case "RESTART":
      return { ...initialState };

    default:
      return state;
  }
}

// How many pages come before the current chapter for the page counter.
export function pagesBefore(chapterIndex) {
  return chapters.slice(0, chapterIndex).reduce((sum, c) => sum + c.pages.filter(sceneEnabled).length, 0);
}
