import { useEffect, useState } from "react";
import Speaker from "./Speaker.jsx";
import useTypewriter from "../game/useTypewriter.js";

function GameReaction({ reaction }) {
  const { shown, done, skip } = useTypewriter(reaction.line);
  return <Speaker text={reaction.line} shown={shown} done={done} onSkip={skip} mood={reaction.mood} />;
}

export default function GameShell({ page, game, result, summary, canEarnHeart, onResult, onNext, children }) {
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reaction, setReaction] = useState(null);
  const [earnedHeart, setEarnedHeart] = useState(false);
  const [endingLine, setEndingLine] = useState(null);
  const [reducedMotion] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const skipDelay = page.config.skipAfterSeconds;
  useEffect(() => {
    if (!started || result || !skipDelay) return;
    const timer = setTimeout(() => setFailed(true), skipDelay * 1000);
    return () => clearTimeout(timer);
  }, [started, result, skipDelay]);
  const resultLines = {
    win: page.winLine,
    loss: page.loseLine,
    tie: page.tieLine ?? page.loseLine,
    skip: page.skipLine ?? (game.added
      ? "We can keep going. I wanted a little time with you anyway."
      : "We'll keep going. I saved your reward for you."),
  };
  const line = result ? endingLine ?? resultLines[result] ?? page.winLine : page.intro;
  const mood = result ? (result === "loss" || result === "tie" ? "pout" : "happy") : page.mood;
  const { shown, done, skip } = useTypewriter(line, page.speed ?? 28);
  const finish = (outcome, rounds, lineOverride) => {
    if (result) return;
    if (lineOverride) setEndingLine(lineOverride);
    if (outcome === "win" && canEarnHeart) setEarnedHeart(true);
    onResult(outcome, rounds);
  };
  return <section className={`game-shell game-shell--${page.gameId} fade-in`}>
    <header className="arcade-heading">
      <span aria-hidden="true">{game.icon}</span>
      <h1>{game.title}</h1>
      {earnedHeart && <output className="bonus-heart-pop" aria-label="Bonus heart earned">♡ +1</output>}
    </header>
    <div className="arcade-content">
      {result && summary}
      {(!started || result) && <Speaker text={line} shown={shown} done={done} onSkip={skip} mood={mood} />}
      {!started && !result && done && <div className="game-ready"><p>{page.instruction}</p><button className="btn-next" onClick={() => setStarted(true)}>Start</button></div>}
      {started && !result && children({ onFinish: finish, onFailed: () => setFailed(true), onReaction: setReaction, reducedMotion })}
      {started && !result && reaction && <GameReaction reaction={reaction} />}
      {!result && (failed || reducedMotion) && <button className="game-skip" onClick={() => finish("skip")}>Skip game</button>}
      {result && done && <div className="game-result"><button className="btn-next" onClick={onNext}>Continue</button></div>}
    </div>
  </section>;
}
