export default function MemoryCard({ card, playerName, photo, developing, compact }) {
  return <article className={`scratch-card written-memory${developing ? " developing" : ""}${compact ? " compact-memory" : ""}`}>
    {photo && <img className="polaroid-photo" src={photo} alt="Your photo for this memory" />}
    <p className="polaroid-note">{card.text}</p>
    <footer><span>Saved by Player 2 ♡</span><strong>{playerName}</strong></footer>
  </article>;
}
