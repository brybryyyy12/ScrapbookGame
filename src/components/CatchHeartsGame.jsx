import { useEffect, useRef, useState } from "react";
import { catchTarget, catchWon } from "../game/games/catchHearts.js";
import { gameMessages } from "../data/config.js";

const FIELD_WIDTH = 360;
const FIELD_HEIGHT = 280;

export default function CatchHeartsGame({ page, onFinish, onFailed, onReaction, reducedMotion }) {
  const { config, missLine, loseLine: retryLine } = page;
  const popcorn = Boolean(config.popcorn);
  const [basketX, setBasketX] = useState(FIELD_WIDTH / 2);
  const [hearts, setHearts] = useState([]);
  const [caught, setCaught] = useState(0);
  const [seconds, setSeconds] = useState(config.seconds);
  const [retry, setRetry] = useState(false);
  const [running, setRunning] = useState(true);
  const [message, setMessage] = useState("");
  const [missed, setMissed] = useState(false);
  const [cloudHits, setCloudHits] = useState(0);
  const tickRef = useRef(0);
  const basketRef = useRef(basketX);
  const gameRef = useRef(null);
  const caughtRef = useRef(0);
  const heartsRef = useRef([]);
  const callbacks = useRef({ onFinish, onFailed });
  callbacks.current = { onFinish, onFailed };
  const target = catchTarget(config, retry);

  useEffect(() => gameRef.current?.focus(), []);

  useEffect(() => {
    if (!running) return undefined;
    const ticksPerSpawn = Math.max(1, Math.round(config.spawnEveryMs / 60));
    const id = setInterval(() => {
      tickRef.current += 1;
      const next = [...heartsRef.current];
      if (tickRef.current % ticksPerSpawn === 0) {
        next.push({ id: tickRef.current, x: 25 + Math.random() * (FIELD_WIDTH - 50), y: -20,
          cloud: !popcorn && tickRef.current % (ticksPerSpawn * 7) === 0 });
      }
      const remaining = [];
      for (const heart of next) {
        const y = heart.y + config.fallSpeed * (reducedMotion ? .65 : 1);
        if (y >= FIELD_HEIGHT - 63 && y <= FIELD_HEIGHT - 20 && Math.abs(heart.x - basketRef.current) < 48) {
          if (heart.cloud) {
            setMessage(gameMessages.catchCloud);
            setCloudHits((hits) => hits + 1);
          } else {
            const updated = caughtRef.current + 1;
            caughtRef.current = updated;
            setCaught(updated);
            if (catchWon(updated, target)) {
              clearInterval(id);
              setRunning(false);
              callbacks.current.onFinish("win");
              return;
            }
          }
        } else if (y <= FIELD_HEIGHT) {
          remaining.push({ ...heart, y });
        } else if (!heart.cloud) {
          setMessage(missLine);
        }
      }
      heartsRef.current = remaining;
      setHearts(remaining);
    }, 60);
    return () => clearInterval(id);
  }, [running, config, target, missLine, popcorn, reducedMotion]);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (seconds !== 0 || !running) return;
    setRunning(false);
    if (!retry) { setRetry(true); setMissed(true); setMessage(retryLine); callbacks.current.onFailed(); }
    else callbacks.current.onFinish("skip");
  }, [seconds, running, retry, retryLine]);
  useEffect(() => {
    if (popcorn && caught === Math.ceil(target / 2)) onReaction({ line: page.progressLine, mood: page.progressMood });
    if (popcorn && !running && missed) onReaction({ line: retryLine, mood: "pout" });
  }, [popcorn, caught, target, running, missed, onReaction, page.progressLine, page.progressMood, retryLine]);

  const moveBasket = (x) => {
    basketRef.current = Math.max(28, Math.min(FIELD_WIDTH - 28, x));
    setBasketX(basketRef.current);
  };
  const movePointer = (event) => {
    const field = event.currentTarget.getBoundingClientRect();
    if (field.width) moveBasket((event.clientX - field.left) / field.width * FIELD_WIDTH);
  };
  const retryGame = () => { caughtRef.current = 0; heartsRef.current = []; setCaught(0); setHearts([]); setSeconds(config.seconds); setRetry(true); setRunning(true); setMissed(false); setMessage(""); tickRef.current = 0; };
  const handleKey = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); moveBasket(basketRef.current + (event.key === "ArrowLeft" ? -28 : 28)); }
  };
  const countLabel = popcorn ? "Popcorn caught" : "Hearts caught";
  return <div className={`catch-game${cloudHits ? " missed" : ""}`} ref={gameRef} onKeyDown={handleKey} tabIndex="0" role="application"
    aria-label={popcorn ? "Catch falling popcorn game" : "Catch falling hearts game"}>
    <div className="arcade-stats catch-stats">
      <div><span>{countLabel}</span><strong>{caught} / {target}</strong>
        <progress max={target} value={caught} aria-label={countLabel} /></div>
      <div><span>Time left</span><strong>{seconds}s</strong>
        <progress max={config.seconds} value={seconds} aria-label="Time left" /></div>
    </div>
    <div className="catch-field" onPointerMove={movePointer} onPointerDown={(event) => {
      if (event.pointerType !== "mouse") event.currentTarget.setPointerCapture(event.pointerId);
      movePointer(event);
    }}>
      {hearts.map((heart) => <span key={heart.id} aria-hidden="true" className={`falling-heart${heart.cloud ? " falling-cloud" : ""}`} style={{ left: `${heart.x / FIELD_WIDTH * 100}%`, top: `${heart.y / FIELD_HEIGHT * 100}%` }}>
        {heart.cloud ? "☁" : popcorn ? "🍿" : "♥"}
      </span>)}
      <span key={cloudHits} aria-hidden="true" className="heart-basket" style={{ left: `${basketX / FIELD_WIDTH * 100}%` }} />
    </div>
    {running && <p className="catch-controls">Drag the basket or use the arrow keys</p>}
    {message && <p className="game-tease">{message}</p>}
    {missed && !running && retry && caught < target && seconds === 0 && <button className="btn-next" onClick={retryGame}>Try again, easier</button>}
  </div>;
}
