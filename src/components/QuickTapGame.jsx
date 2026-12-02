import { useEffect, useRef, useState } from "react";
import { nextAntSpot, targetFor, targetOutcome } from "../game/games/targetGame.js";

export default function QuickTapGame({ page, onFinish, onFailed, onReaction, reducedMotion }) {
  const { config } = page;
  const ants = page.gameId === "swat-ants";
  const [retry, setRetry] = useState(false);
  const [hits, setHits] = useState(0);
  const [seconds, setSeconds] = useState(config.seconds);
  const [spot, setSpot] = useState(() => ants ? nextAntSpot(config.spots, -1) : null);
  const lastSpot = useRef(-1);
  const reacted = useRef(false);
  const button = useRef(null);
  const outcome = targetOutcome(hits, seconds, config, retry);
  const target = targetFor(config, retry);
  const active = outcome === null;

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => setSeconds((remaining) => Math.max(0, remaining - 1)), 1000);
    return () => clearInterval(timer);
  }, [active]);
  useEffect(() => {
    if (!ants || !active) return;
    if (spot !== null) lastSpot.current = spot;
    const delay = spot === null ? config.respawnMs : reducedMotion ? config.reducedVisibleMs : config.visibleMs;
    const timer = setTimeout(() => setSpot(nextAntSpot(config.spots, lastSpot.current)), delay);
    return () => clearTimeout(timer);
  }, [ants, active, spot, config, reducedMotion]);
  useEffect(() => {
    if (outcome === "win") onFinish("win");
    if (outcome === "expired" && reacted.current !== "expired") {
      reacted.current = "expired";
      onFailed();
      onReaction({ line: retry ? "Alright, the snacks win this one. Let's keep going." : page.loseLine, mood: "pout" });
    }
  }, [outcome, onFinish, onFailed, onReaction, retry, page.loseLine]);
  useEffect(() => {
    if (active) button.current?.focus({ preventScroll: true });
  }, [active]);

  const hit = () => {
    if (!active || (ants && spot === null)) return;
    if (ants) setSpot(null);
    setHits(hits + 1);
    if (!reacted.current && hits + 1 >= Math.ceil(target / 2)) {
      reacted.current = "progress";
      onReaction({ line: page.progressLine, mood: page.progressMood });
    }
  };
  const tryAgain = () => {
    reacted.current = false;
    setRetry(true);
    setHits(0);
    setSeconds(config.seconds);
    if (ants) setSpot(nextAntSpot(config.spots, lastSpot.current));
  };

  return <div className="quick-tap-game">
    <div className="arcade-stats">
      <div><span>{ants ? "Ants swatted" : "Fries stolen"}</span><strong>{hits} / {target}</strong>
        <progress max={target} value={hits} aria-label={ants ? "Ants swatted" : "Fries stolen"} /></div>
      <div><span>Time left</span><strong>{seconds}s</strong><progress aria-label="Time left" max={config.seconds} value={seconds} /></div>
    </div>
    {ants ? <div className="ant-blanket">
      <button ref={button} type="button" className="ant-target" aria-label="Swat ant" disabled={!active}
        data-waiting={spot === null} style={{ "--ant-column": (spot ?? lastSpot.current) % 3 + 1, "--ant-row": Math.floor((spot ?? lastSpot.current) / 3) + 1 }}
        onClick={hit}>🐜</button>
    </div> : <button ref={button} type="button" className="fries-plate" onClick={hit} disabled={!active} aria-label="Steal a fry">
      <span className="fries-pile" aria-hidden="true">
        {Array.from({ length: Math.ceil((target - hits) * 12 / target) }, (_, index) =>
          <i key={index} style={{ "--fry-index": index }} />)}
      </span>
      <span>Steal a fry</span>
    </button>}
    {outcome === "expired" && <div className="quick-tap-actions" role="status">
      <strong>Time's up</strong>
      {!retry && <button type="button" className="btn-next" onClick={tryAgain}>Try again, easier</button>}
    </div>}
  </div>;
}
