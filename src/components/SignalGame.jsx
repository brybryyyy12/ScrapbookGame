import { useEffect, useState } from "react";
import { connectedPipePath, pipeDirections, pipeHint, pipeLayouts, rotatePipe, scramblePipes } from "../game/games/pipePuzzle.js";
import { seededRandom } from "../game/games/seededRandom.js";

export default function SignalGame({ page, seed, onFinish, onReaction, reducedMotion }) {
  const [{ layout, initial }] = useState(() => {
    const random = seededRandom(seed);
    const layout = pipeLayouts[Math.floor(random() * pipeLayouts.length)];
    return { layout, initial: scramblePipes(layout, random) };
  });
  const [tiles, setTiles] = useState(initial);
  const [showHint, setShowHint] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const [turned, setTurned] = useState(false);
  const path = connectedPipePath(tiles, layout.entry, layout.exit);
  const connected = path.length > 0;
  const hint = highlight ? pipeHint(layout, tiles) : undefined;
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(true), page.config.hintAfterSeconds * 1000);
    return () => clearTimeout(timer);
  }, [page.config.hintAfterSeconds]);
  useEffect(() => {
    if (!connected) return;
    const timer = setTimeout(() => onFinish("win"), reducedMotion ? 120 : 1050);
    return () => clearTimeout(timer);
  }, [connected, reducedMotion, onFinish]);

  return <div className={`signal-game${connected ? " signal-game--connected" : ""}`}>
    <div className="signal-meter" role="status">
      <span aria-hidden="true"><i /><i /><i /><i /></span>
      {connected ? "Signal connected" : "Calibrating the connection…"}
    </div>
    <div className="pipe-board" role="group" aria-label="Connection pipes">
      <span className="pipe-terminal pipe-terminal--left" style={{ gridRow: Math.floor(layout.entry / 3) + 1 }} aria-label="Player 1 terminal">P1</span>
      {tiles.map((mask, index) => {
        const lit = path.indexOf(index);
        const directions = pipeDirections.filter(({ bit }) => mask & bit);
        return <button key={index} type="button"
          className={`pipe-tile${index === hint ? " pipe-tile--hint" : ""}${lit >= 0 ? " pipe-tile--lit" : ""}`}
          style={{ gridRow: Math.floor(index / 3) + 1, gridColumn: index % 3 + 2 }}
          aria-label={`Rotate pipe ${index + 1}, opens ${directions.map(({ name }) => name).join(" and ")}`}
          disabled={connected} onClick={() => {
            setTiles(tiles.map((value, slot) => slot === index ? rotatePipe(value) : value));
            setHighlight(false);
            if (!turned) {
              setTurned(true);
              onReaction({ line: page.progressLine, mood: page.progressMood });
            }
          }}>
          <span className="pipe-core" aria-hidden="true" />
          {directions.map(({ name }) => <span key={name} className={`pipe-arm pipe-arm--${name}`} aria-hidden="true" />)}
          {lit >= 0 && <span className="pipe-pulse" style={{ "--pulse-step": lit }} aria-hidden="true">♥</span>}
        </button>;
      })}
      <span className="pipe-terminal pipe-terminal--right" style={{ gridRow: Math.floor(layout.exit / 3) + 1 }} aria-label="Player 2 terminal">P2</span>
    </div>
    {showHint && !connected && <button type="button" className="choice" onClick={() => setHighlight(true)}>Hint</button>}
  </div>;
}
