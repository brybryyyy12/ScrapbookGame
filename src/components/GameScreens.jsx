import { useEffect, useState } from "react";
import { connectionLines, distanceKm, her, lobbySecretHint, speaker } from "../data/config.js";
import { GameWindow } from "./GameFrame.jsx";
import { wishLocations } from "../data/wishSecrets.js";
import { WishSecret } from "./Wishes.jsx";
import { focusEditable } from "./CopyMessage.jsx";

export function TitleScreen({ hasSave, onStart, onContinue }) {
  return <GameWindow status={hasSave ? "saved session found" : "awaiting player 2"} session>
    <section className="game-scene session-screen title-screen">
      <div className="link-mark" aria-hidden="true"><i /><span>♡</span><i /></div>
      <h1>A Little Adventure<br />With You <span>♡</span></h1>
      <p>a co-op game for two</p>
      <div className="session-actions">
        {hasSave ? <><button className="btn-start" onClick={onContinue}>Continue</button><button className="choice" onClick={onStart}>New game</button></>
          : <button className="btn-start press-start" onClick={onStart}>PRESS START</button>}
      </div>
    </section>
  </GameWindow>;
}

export function ConnectingScreen({ onConnected }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const typing = setInterval(() => setCount((value) => value + 1), 30);
    const finish = setTimeout(onConnected, 4000);
    return () => { clearInterval(typing); clearTimeout(finish); };
  }, [onConnected]);
  const typed = connectionLines.join("\n").slice(0, count);
  return <GameWindow status="searching for signal" session>
    <section className="game-scene session-screen connecting-screen">
      <div className="signal" aria-hidden="true"><i /><i /><i /><i /><span>♡</span></div>
      <h1>Connecting...</h1>
      <p className="connection-log" aria-hidden="true">{typed}</p>
      {Number.isFinite(distanceKm) && distanceKm >= 0 && <p>Distance: {distanceKm.toLocaleString()} km</p>}
      <button className="choice" onClick={onConnected}>Skip connection</button>
    </section>
  </GameWindow>;
}

export function LobbyScreen({ name, onName, onReady, wishSession }) {
  return <GameWindow status="co-op lobby" session>
    <section className="game-scene session-screen lobby-screen">
      <h1>Player 2 has joined</h1>
      <div className="player-slots">
        <div className="lobby-wish-spot">
          <span>PLAYER 1</span><strong>{speaker.name}</strong><small>✓ READY</small>
          <WishSecret id={wishLocations.lobby} label="Tiny heart beside Player 1" symbol="♡" session={wishSession} />
        </div>
        <div><span>PLAYER 2</span><strong>{name.trim() || her.nickname}</strong><small>JOINED ♡</small></div>
      </div>
      {lobbySecretHint && <p className="lobby-secret-hint"><strong>{speaker.name}</strong><span>{lobbySecretHint}</span></p>}
      <form onSubmit={(event) => { event.preventDefault(); onReady(); }}>
        <label htmlFor="player-name">Your player name (optional)</label>
        <input id="player-name" value={name} placeholder={her.nickname} maxLength={16} onFocus={focusEditable}
          onChange={(event) => onName(event.target.value)} />
        <button className="btn-start">Ready!</button>
      </form>
    </section>
  </GameWindow>;
}

export function StageCard({ chapter, onContinue }) {
  return <div className="stage-card fade-in">
    <p className="hud-label">STAGE {chapter.number}</p>
    <h1>{chapter.title}</h1>
    <p>{chapter.subtitle}</p>
    <button className="btn-next" onClick={onContinue}>Continue</button>
  </div>;
}
