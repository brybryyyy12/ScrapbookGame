import { useEffect, useRef, useState } from "react";
import { gameMessages, matchMessages, photos } from "../data/config.js";
import { allPairsFound, createMemoryDeck, isPair, revealMatchedMemory } from "../game/games/memoryMatch.js";
import MemoryCard from "./MemoryCard.jsx";

const faces = ["♡", "✿", "☆", "☁", "☾", "❀"];

function PairFace({ pair }) {
  const [extension, setExtension] = useState("png");
  const name = photos.matchPairs[pair]?.replace(/\.(png|jpg)$/i, "");
  const [showPhoto, setShowPhoto] = useState(Boolean(name));
  if (!name || !showPhoto) return <span className="match-token">{faces[pair % faces.length]}</span>;
  return <img className="match-photo" src={`${import.meta.env.BASE_URL}photos/${name}.${extension}`} alt="A picture for this pair" onError={() => { if (extension === "png") setExtension("jpg"); else setShowPhoto(false); }} />;
}

export default function MemoryMatchGame({ config, memoryCards, playerName, onFinish, onFailed }) {
  const [cards] = useState(() => createMemoryDeck(config.pairs));
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState(() => new Set());
  const [moves, setMoves] = useState(0);
  const [message, setMessage] = useState(null);
  const complete = allPairsFound(cards, matched);
  const callbacks = useRef({ onFinish, onFailed });
  callbacks.current = { onFinish, onFailed };
  useEffect(() => {
    if (open.length !== 2) return undefined;
    const [first, second] = open.map((id) => cards.find((card) => card.id === id));
    const timeout = setTimeout(() => {
      if (isPair(first, second)) {
        const updated = new Set(matched).add(first.id).add(second.id);
        setMatched(updated);
        setMessage(revealMatchedMemory(memoryCards, matched.size / 2, matchMessages));
      } else {
        setMessage({ text: gameMessages.memoryMismatch });
        callbacks.current.onFailed();
      }
      setOpen([]);
    }, 650);
    return () => clearTimeout(timeout);
  }, [open, cards, matched, memoryCards]);
  useEffect(() => {
    if (!complete) return;
    const timeout = setTimeout(() => callbacks.current.onFinish("win"), 1400);
    return () => clearTimeout(timeout);
  }, [complete]);

  const flip = (card) => {
    if (open.length >= 2 || matched.has(card.id) || open.includes(card.id)) return;
    setOpen((current) => [...current, card.id]);
    if (open.length === 1) setMoves((count) => count + 1);
  };
  return <div className="memory-match-game">
    <div className="arcade-stats match-moves">
      <div><span>Pairs found</span><strong>{matched.size / 2} / {config.pairs}</strong>
        <progress max={config.pairs} value={matched.size / 2} aria-label="Pairs found" /></div>
      <div><span>Turns</span><strong>{moves}</strong></div>
    </div>
    <div className="match-grid">{cards.map((card) => {
      const found = matched.has(card.id);
      const faceUp = open.includes(card.id) || found;
      return <button key={card.id} className={`match-card${faceUp ? " face-up" : ""}${found ? " match-found" : ""}`} onClick={() => flip(card)} disabled={found} aria-label={faceUp ? `${found ? "Matched pair" : "Pair"} ${card.pair + 1}` : "Turn over a card"} aria-pressed={faceUp}>
        <span className="match-inner"><span className="match-back" aria-hidden="true">✦</span><span className="match-front">{faceUp && <PairFace pair={card.pair} />}</span></span>
        {found && <span className="match-check" aria-hidden="true">✓</span>}
      </button>;
    })}</div>
    <div className="match-reveal" role="status">
      {message?.card && <MemoryCard key={message.card.id} card={message.card} playerName={playerName} compact developing />}
      {message?.text && <p className="match-message">{message.text}</p>}
    </div>
  </div>;
}
