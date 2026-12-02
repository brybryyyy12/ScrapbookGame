import { useEffect, useId, useRef, useState } from "react";
import { wishes } from "../data/config.js";
import { wishSecrets } from "../data/wishSecrets.js";
import { availableWishToken, maxWishLength } from "../game/wishes.js";
import useTypewriter from "../game/useTypewriter.js";
import CopyMessage, { focusEditable } from "./CopyMessage.jsx";
import Speaker from "./Speaker.jsx";

export function WishSecret({ id, label, symbol, session }) {
  const [popped, setPopped] = useState(false);
  const found = session.data.found.includes(id);
  return <button type="button" className={`wish-secret${found ? " wish-found" : ""}`}
    aria-label={label} disabled={found} onClick={() => setPopped(session.reveal(id))}>
    <span aria-hidden="true">{symbol}</span>
    {popped && <span className="wish-pop" aria-hidden="true">✦</span>}
  </button>;
}

export function WishNotice({ notice }) {
  return <div className="wish-live" role="status" aria-live="polite">
    {notice && <div className="wish-toast fade-in">{notice.gold && <span aria-hidden="true">✦ </span>}{notice.text}</div>}
  </div>;
}

function SendWish({ wish, primary }) {
  return <CopyMessage text={`I'm using my wish ♡ → ${wish.text}`} label="Send my wish to Player 1"
    fieldLabel="Wish to copy" primary={primary} />;
}

function WishDialog({ token, session, onClose }) {
  const dialog = useRef(null);
  const titleId = useId();
  const inputId = useId();
  const [draft, setDraft] = useState("");
  const [used, setUsed] = useState(null);
  const [error, setError] = useState("");
  const { shown, done, skip } = useTypewriter(used ? wishes.lines.received : "");
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => { if (node.open) node.close(); };
  }, []);

  return <dialog ref={dialog} className="coupon-dialog wish-dialog" aria-labelledby={titleId}
    onCancel={(event) => {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    }}>
    <h2 id={titleId}>{used ? "Wish saved ♡" : "Make a wish ♡"}</h2>
    {used ? <div className="wish-confirmation fade-in">
      <span className="wish-pop" aria-hidden="true">✦</span>
      <Speaker text={wishes.lines.received} shown={shown} done={done} onSkip={skip} mood="sparkle" />
      <p>Paste it to me so I can grant it ♡</p>
      <SendWish wish={used} primary />
      <button className="choice" type="button" onClick={onClose}>Done</button>
    </div> : <form className="wish-form" onSubmit={(event) => {
      event.preventDefault();
      if (!draft.trim()) return;
      const wish = session.spend(token, draft);
      if (wish) setUsed(wish);
      else setError(wishes.lines.alreadyUsed);
    }}>
      <p>{wishes.terms}</p>
      <label htmlFor={inputId}>What would you like to ask for?</label>
      <textarea id={inputId} rows={4} value={draft} maxLength={maxWishLength} onFocus={focusEditable}
        onChange={(event) => setDraft(event.target.value)} aria-describedby={inputId + "-count"} />
      <small id={inputId + "-count"} className="character-count">{draft.length} / {maxWishLength}</small>
      {error && <p role="status">{error}</p>}
      <div className="memory-actions">
        <button className="btn-next" disabled={!draft.trim() || Boolean(error)}>Make my wish</button>
        <button className="choice" type="button" onClick={onClose}>Not yet</button>
      </div>
    </form>}
  </dialog>;
}

export default function Wishes({ session }) {
  const [token, setToken] = useState(null);
  const { data, persistent } = session;
  const next = availableWishToken(data);
  return <section className="wishes-section">
    <h2>Wishes</h2>
    <p className="wishes-count">Secrets found: {data.found.length} / {wishSecrets.length}</p>
    <ol className="wish-slots" aria-label="Wish tokens">
      {wishSecrets.map((id) => {
        const found = data.found.includes(id);
        return <li key={id} className={found ? "slot-found" : ""} aria-label={found ? "Secret found" : "Undiscovered secret"}>
          <span aria-hidden="true">{found ? "✦" : "???"}</span>
        </li>;
      })}
    </ol>
    {!persistent && <p>Send your wish to me right away so it doesn't get lost.</p>}
    {next && <button className="btn-next" type="button" onClick={() => setToken(next)}>Use a wish</button>}
    {data.used.length > 0 && <>
      <h3>My wishes</h3>
      <ul className="my-wishes">{data.used.map((wish) => <li key={wish.tokenId}>
        <p>{wish.text}</p><SendWish wish={wish} />
      </li>)}</ul>
      <p>Paste it to me so I can grant it ♡</p>
    </>}
    {token && <WishDialog token={token} session={session} onClose={() => setToken(null)} />}
  </section>;
}
