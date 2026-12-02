import { useEffect, useState } from "react";
import { connectStar, constellationComplete, heartStars } from "../game/games/constellation.js";

function StarLink({ from, to }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  return <span className="star-link" aria-hidden="true" style={{
    left: from[0] + "%", top: from[1] + "%", width: Math.hypot(dx, dy) + "%",
    transform: `rotate(${Math.atan2(dy, dx)}rad)`,
  }} />;
}

export default function ConstellationGame({ page, onFinish, onReaction, reducedMotion }) {
  const [progress, setProgress] = useState(0);
  const [numbers, setNumbers] = useState(false);
  const [shake, setShake] = useState(null);
  const complete = constellationComplete(progress, heartStars.length);

  useEffect(() => {
    if (numbers || complete) return;
    const timer = setTimeout(() => setNumbers(true), page.config.hintAfterSeconds * 1000);
    return () => clearTimeout(timer);
  }, [progress, numbers, complete, page.config.hintAfterSeconds]);
  useEffect(() => {
    if (!complete) return;
    const timer = setTimeout(() => onFinish("win"), reducedMotion ? 120 : 780);
    return () => clearTimeout(timer);
  }, [complete, reducedMotion, onFinish]);
  useEffect(() => {
    if (shake === null) return;
    const timer = setTimeout(() => setShake(null), 240);
    return () => clearTimeout(timer);
  }, [shake]);

  return <div className="constellation-game">
    <p role="status">{complete ? "Heart complete" : `Stars connected: ${progress} / ${heartStars.length}`}</p>
    <div className={`constellation-board${complete ? " constellation-complete" : ""}`} role="group" aria-label="Connect the stars">
      {complete && <span className="constellation-fill" aria-hidden="true"
        style={{ clipPath: `polygon(${heartStars.map(([x, y]) => `${x}% ${y}%`).join(", ")})` }} />}
      {heartStars.slice(1, progress).map((star, index) => <StarLink key={index} from={heartStars[index]} to={star} />)}
      {complete && <StarLink from={heartStars.at(-1)} to={heartStars[0]} />}
      {heartStars.map(([x, y], index) => <button type="button" key={index}
        className={`star${index < progress ? " star-connected" : ""}${index === 0 && !progress ? " star-start" : ""}${shake === index ? " star-shake" : ""}`}
        aria-label={`Star ${index + 1}${index < progress ? ", connected" : ""}`} aria-pressed={index < progress}
        style={{ left: x + "%", top: y + "%" }} disabled={complete}
        onClick={() => {
          const next = connectStar(progress, index, heartStars.length);
          if (next === progress) {
            if (index >= progress && !reducedMotion) setShake(index);
            return;
          }
          setProgress(next);
          if (next === Math.ceil(heartStars.length / 2)) onReaction({ line: page.progressLine, mood: page.progressMood });
        }}>
        <span aria-hidden="true">✧</span>
        {numbers && index >= progress && <small aria-hidden="true">{index + 1}</small>}
      </button>)}
    </div>
  </div>;
}
