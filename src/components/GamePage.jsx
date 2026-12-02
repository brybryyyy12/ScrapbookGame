import GameShell from "./GameShell.jsx";
import CatchHeartsGame from "./CatchHeartsGame.jsx";
import RpsGame, { RpsSummary } from "./RpsGame.jsx";
import MemoryMatchGame from "./MemoryMatchGame.jsx";
import SignalGame from "./SignalGame.jsx";
import QuickTapGame from "./QuickTapGame.jsx";
import TriviaGame from "./TriviaGame.jsx";
import ConstellationGame from "./ConstellationGame.jsx";
import MazeGame from "./MazeGame.jsx";
import { gameCatalog } from "../data/gameCatalog.js";
import { addBonusHeart } from "../game/bonusHearts.js";

const gameComponents = {
  "connect-signal": SignalGame,
  "swat-ants": QuickTapGame,
  "steal-fries": QuickTapGame,
  trivia: TriviaGame,
  constellation: ConstellationGame,
  "pick-path": MazeGame,
};

export default function GamePage({ page, result, memoryCards, playerName, rounds, bonusHearts, puzzleSeed, onResult, onNext }) {
  const isRps = page.gameId === "rps" || page.gameId === "rps-rematch";
  const Game = gameComponents[page.gameId];
  return <GameShell page={page} game={gameCatalog[page.gameId]} result={result} onResult={onResult} onNext={onNext}
    canEarnHeart={addBonusHeart(bonusHearts, page.gameId) !== bonusHearts}
    summary={isRps && Array.isArray(rounds) && rounds.length > 0 ? <RpsSummary rounds={rounds} maxRounds={page.config.rounds} result={result} /> : null}>
    {({ onFinish, onFailed, onReaction, reducedMotion }) => {
      if (page.gameId === "catch-hearts" || page.gameId === "catch-popcorn") {
        return <CatchHeartsGame page={page} reducedMotion={reducedMotion} onFinish={onFinish} onFailed={onFailed} onReaction={onReaction} />;
      }
      if (isRps) return <RpsGame page={page} onFinish={onFinish} />;
      if (page.gameId === "memory-match") return <MemoryMatchGame config={page.config} memoryCards={memoryCards} playerName={playerName} onFinish={onFinish} onFailed={onFailed} />;
      return <Game page={page} seed={puzzleSeed} reducedMotion={reducedMotion} onFinish={onFinish} onFailed={onFailed} onReaction={onReaction} />;
    }}
  </GameShell>;
}
