import { useEffect, useReducer, useState } from "react";
import { chapters } from "./data/index.js";
import { her } from "./data/config.js";
import { gameReducer, initialState } from "./game/gameReducer.js";
import { readProgress, saveProgress } from "./game/storage.js";
import useWishSession from "./game/useWishSession.js";
import { wishLocations } from "./data/wishSecrets.js";
import GameFrame from "./components/GameFrame.jsx";
import { ConnectingScreen, LobbyScreen, StageCard, TitleScreen } from "./components/GameScreens.jsx";
import LetterPage from "./components/LetterPage.jsx";
import QuestionPage from "./components/QuestionPage.jsx";
import ConversationPage from "./components/ConversationPage.jsx";
import PolaroidPage from "./components/PolaroidPage.jsx";
import { ChatPage, SliderPage, WaxSealPage } from "./components/ExtraScenes.jsx";
import EndingPage from "./components/EndingPage.jsx";
import CreditsPage from "./components/CreditsPage.jsx";
import GamePage from "./components/GamePage.jsx";
import RewardPage from "./components/RewardPage.jsx";
import CouponBookPage from "./components/CouponBookPage.jsx";
import { WishNotice, WishSecret } from "./components/Wishes.jsx";

function PageRenderer({ page, state, couponProps, dispatch, isLastPage, onCredits, wishSession }) {
  const playerName = state.playerName || her.nickname;
  const onNext = () => dispatch({ type: "NEXT" });
  const onChoose = (choice, value) => dispatch({ type: "CHOOSE", pageId: page.id, choice, value });
  const props = { page, playerName, isLastPage, onNext, onChoose, selectedChoiceId: state.selectedChoiceId };
  switch (page.type) {
    case "letter":
      return <LetterPage page={page} onContinue={onNext} />;
    case "question":
      if (wishLocations[page.id]) return <div className="wish-question">
        <WishSecret id={wishLocations[page.id]} session={wishSession} symbol={page.id === "ch4-food" ? "•" : "✧"}
          label={page.id === "ch4-food" ? "Tiny crumb" : "Faint star"} />
        <QuestionPage {...props} />
      </div>;
      return <QuestionPage {...props} />;
    case "finalQuestion":
      return <QuestionPage {...props} />;
    case "memoryCard":
      return <PolaroidPage page={page} playerName={playerName} card={state.memoryCards.find((card) => card.id === page.id)}
        sessionPhoto={state.memoryPhotos[page.id]} completion={state.selectedChoiceId} found={state.flags.foundEnvelope}
        onComplete={(text, photo) => dispatch({ type: "COMPLETE_MEMORY", text, photo })}
        onFlag={(name, value) => dispatch({ type: "FLAG", name, value })} onNext={onNext} />;
    case "game":
      return <GamePage page={page} result={state.gameResults[page.gameId]} memoryCards={state.memoryCards} playerName={playerName} onNext={onNext}
        rounds={state.rpsRounds[page.gameId]} bonusHearts={state.bonusHearts} puzzleSeed={state.puzzleSeed}
        onResult={(result, rounds) => dispatch({ type: "GAME_RESULT", gameId: page.gameId, result, rounds,
          couponId: result === "skip" ? page.onSkip?.coupon : page.onWin?.coupon })} />;
    case "reward":
      return <RewardPage page={page} couponProps={couponProps} onNext={onNext} />;
    case "couponBook":
      return <CouponBookPage page={page} couponProps={couponProps} onNext={onNext} />;
    case "ending":
      return <EndingPage ending={state.ending} playerName={playerName} memoryCards={state.memoryCards}
        memoryPhotos={state.memoryPhotos} bonusHearts={state.bonusHearts} couponProps={couponProps} wishSession={wishSession} onCredits={onCredits} />;
    case "chat":
      return <ChatPage page={page} onNext={onNext} />;
    case "slider":
      return <SliderPage {...props} savedValue={state.sliderValues[page.id]} />;
    case "waxSeal":
      return <WaxSealPage page={page} onNext={onNext} />;
    default:
      return <ConversationPage {...props} answers={state.answers} freeText={state.freeText}
        onText={(value) => dispatch({ type: "SET_TEXT", pageId: page.id, value })}
        onTextDone={(written) => dispatch({ type: "COMPLETE_TEXT", written })} />;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [saved, setSaved] = useState(() => readProgress());
  const wishSession = useWishSession();
  const couponProps = {
    couponIds: state.coupons,
    redeemedCouponIds: state.redeemedCoupons,
    onRedeem: (id) => dispatch({ type: "REDEEM_COUPON", id }),
  };
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport || !window.matchMedia("(pointer: coarse)").matches) return;
    const style = document.documentElement.style;
    const update = () => {
      if (viewport.scale !== 1) {
        style.removeProperty("--visible-height");
        style.removeProperty("--visible-top");
        return;
      }
      style.setProperty("--visible-height", viewport.height + "px");
      style.setProperty("--visible-top", viewport.offsetTop + "px");
    };
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      style.removeProperty("--visible-height");
      style.removeProperty("--visible-top");
    };
  }, []);
  useEffect(() => {
    if (state.screen !== "title") saveProgress(state);
  }, [state]);

  const restart = () => {
    saveProgress(initialState);
    setSaved(null);
    dispatch({ type: "RESTART" });
  };
  const start = () => {
    saveProgress(initialState);
    setSaved(null);
    dispatch({ type: "START", seed: Math.floor(Math.random() * 2 ** 32) });
  };
  let content;
  if (state.screen === "title") {
    content = <TitleScreen hasSave={Boolean(saved)} onStart={start} onContinue={() => dispatch({ type: "RESUME", state: saved })} />;
  } else if (state.screen === "connecting") {
    content = <ConnectingScreen onConnected={() => dispatch({ type: "CONNECTED" })} />;
  } else if (state.screen === "lobby") {
    content = <LobbyScreen name={state.playerName} onName={(name) => dispatch({ type: "SET_NAME", name })} wishSession={wishSession}
      onReady={() => dispatch({ type: "READY" })} />;
  } else {
    const chapter = chapters[state.chapterIndex];
    const page = state.screen === "ending" ? chapter.pages.at(-1) : chapter.pages[state.pageIndex];
    const nextChapter = chapters[state.chapterIndex + 1];
    content = <GameFrame state={state} couponProps={couponProps} wishSession={wishSession}>
      {state.screen === "credits" ? <CreditsPage state={state} couponProps={couponProps} wishSession={wishSession} onRestart={restart} />
        : state.screen === "chapterEnd" ? <StageCard chapter={nextChapter}
            onContinue={() => dispatch({ type: "NEXT_CHAPTER" })} />
        : <PageRenderer key={page.id} page={page} state={state} couponProps={couponProps} dispatch={dispatch} wishSession={wishSession}
            isLastPage={state.pageIndex === chapter.pages.length - 1}
            onCredits={() => dispatch({ type: "CREDITS" })} />}
    </GameFrame>;
  }
  return <>{content}<WishNotice notice={wishSession.notice} /></>;
}
