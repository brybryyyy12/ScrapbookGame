import { useState } from "react";

export default function LetterPage({ page, onContinue }) {
  const [declines, setDeclines] = useState(0);

  return (
    <article className="letter invite fade-in">
      <h1>Player 1 has invited you to a co-op game</h1>
      <p className="letter-greeting">{page.greeting}</p>
      <p className="letter-body">{page.body}</p>
      <p className="letter-closing">{page.closing}</p>
      <p className="invite-feedback" role="status">{declines > 0 ? "Hmm, that button seems broken ♡" : ""}</p>
      <div className="session-actions">
        <button className="choice" onClick={(event) => {
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            event.currentTarget.animate([{ transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0)" }], { duration: 150, iterations: 2 });
          }
          setDeclines((count) => count + 1);
        }}>Decline</button>
        <button className="btn-next" onClick={onContinue}>Accept</button>
      </div>
    </article>
  );
}
