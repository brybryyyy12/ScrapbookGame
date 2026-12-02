import { useLayoutEffect, useState } from "react";
import { chapters } from "../data/index.js";
import { distanceKm, her, speaker, stageStatus } from "../data/config.js";
import { getProgress } from "../game/progress.js";
import CouponBook from "./CouponBook.jsx";

export function GameWindow({ children, status, inventory, onInventory, session = false, accent }) {
  const [heart, setHeart] = useState(0);
  return <main className={`game-window${session ? " session-window" : ""}${accent ? ` accent-${accent}` : ""}`}>
    <header className="game-bar">
      <span className="window-label">A Little Adventure With You <span>· Co-op</span></span>
      <button className="window-heart" aria-label="Send a little floating heart" onClick={() => setHeart((value) => value + 1)}>♡</button>
      {heart > 0 && <span aria-hidden="true" key={heart} className="floating-heart">♡</span>}
    </header>
    {children}
    <footer className="game-status"><span><i aria-hidden="true" />{status}</span>
      {onInventory && <button className="coupon-count" onClick={onInventory}
        aria-label={`Open coupon book, ${inventory} coupons`}><i className="ticket-icon" aria-hidden="true" />{inventory}</button>}
    </footer>
  </main>;
}

export default function GameFrame({ state, couponProps, wishSession, children }) {
  const [couponOpen, setCouponOpen] = useState(false);
  const chapter = chapters[state.chapterIndex];
  const { scene, total, distance } = getProgress(state);
  const playerName = state.playerName || her.nickname;
  const sceneLabel = `SCENE ${String(scene).padStart(2, "0")} / ${total}`;
  const hasKm = Number.isFinite(distanceKm) && distanceKm >= 0;
  const remaining = hasKm ? ` · ${Math.round(distanceKm * distance / 100).toLocaleString()} km` : "";

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [state.screen, state.chapterIndex, state.pageIndex]);

  return <GameWindow accent={state.ending} status={distance ? stageStatus[state.chapterIndex] : "connection stable ♡"}
    inventory={state.coupons.length} onInventory={() => setCouponOpen(true)}>
    <div className="game-hud">
      <div className="hud-row hud-players"><span>P1 <strong>{speaker.name}</strong></span><span aria-hidden="true">♡</span><span>P2 <strong>{playerName}</strong></span></div>
      <div className="hud-row hud-stage"><span>STAGE {chapter.number} · {chapter.title}</span><span>{sceneLabel}</span></div>
      <div className={`distance-hud${distance === 0 ? " distance-connected" : ""}`}>
        <span>{distance === 0 ? "Connected ♡" : `Distance: ${distance}%${remaining}`}</span>
        <div role="meter" aria-label="Distance remaining" aria-valuemin="0" aria-valuemax="100" aria-valuenow={distance} className="distance-meter">
          <span style={{ width: `${distance}%` }} />
        </div>
      </div>
    </div>
    <section className="game-scene" key={`${state.screen}-${state.chapterIndex}-${state.pageIndex}`}>{children}</section>
    <CouponBook couponProps={couponProps} bonusHearts={state.bonusHearts} wishSession={wishSession} open={couponOpen} onClose={() => setCouponOpen(false)} />
  </GameWindow>;
}
