import { useRef, useState } from "react";
import { maxMemoryLength } from "../game/memoryCards.js";
import { resizeMemoryPhoto } from "../game/memoryPhoto.js";
import useTypewriter from "../game/useTypewriter.js";
import { focusEditable } from "./CopyMessage.jsx";
import MemoryCard from "./MemoryCard.jsx";
import Speaker from "./Speaker.jsx";

export default function PolaroidPage({ page, playerName, card, sessionPhoto, completion, found, onFlag, onComplete, onNext }) {
  const [draft, setDraft] = useState("");
  const [photo, setPhoto] = useState("");
  const [processingPhoto, setProcessingPhoto] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef(null);
  const line = completion === "memory-kept" ? page.kept : page.skipped;
  const { shown, done, skip } = useTypewriter(completion ? line : "");

  const addPhoto = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setProcessingPhoto(true);
    setError("");
    try {
      setPhoto(await resizeMemoryPhoto(file));
    } catch {
      setError("I couldn't open that photo. You can try another one.");
    } finally {
      setProcessingPhoto(false);
    }
  };

  return <section className="polaroid-page fade-in">
    {page.showEnvelope ? <header className="memory-heading">
      <h1 className="memory-title">Your Memory Cards</h1>
      <button type="button" className={"hidden-envelope" + (found ? " opened" : "")} aria-label="Open the tiny tucked-away note"
        aria-pressed={found} onClick={() => onFlag("foundEnvelope", true)}><span aria-hidden="true">♡</span></button>
    </header> : <h1 className="memory-title">Your Memory Cards</h1>}
    {!completion && <>
      {page.intro && <p className="memory-intro">{page.intro}</p>}
      <form className="scratch-card memory-form" onSubmit={(event) => {
        event.preventDefault();
        if (draft.trim() && !processingPhoto) onComplete(draft, photo);
      }}>
        {photo ? <img className="polaroid-photo" src={photo} alt="Your selected photo" />
          : <div className="polaroid-photo-placeholder memory-placeholder" aria-hidden="true">♡</div>}
        <div className="memory-photo-actions">
          <button className="choice" type="button" disabled={processingPhoto} onClick={() => fileInput.current.click()}>{photo ? "Change photo" : "Add a photo"}</button>
          {photo && <button className="choice" type="button" disabled={processingPhoto} onClick={() => setPhoto("")}>Remove photo</button>}
          <input ref={fileInput} type="file" accept="image/*" hidden onChange={addPhoto} />
        </div>
        <small className="local-note">Stays on your device ♡</small>
        <p className="local-note" role="status">{processingPhoto ? "Preparing your photo…" : error}</p>
        <label htmlFor="memory-text">{page.prompt}</label>
        <textarea id="memory-text" value={draft} maxLength={maxMemoryLength} onFocus={focusEditable}
          onChange={(event) => setDraft(event.target.value)} aria-describedby="memory-length" rows={3} />
        <small id="memory-length" className="character-count">{draft.length} / {maxMemoryLength}</small>
        <div className="memory-actions">
          <button className="btn-next" disabled={!draft.trim() || processingPhoto}>Keep this memory ♡</button>
          <button className="choice" type="button" onClick={() => onComplete("")}>Skip this one</button>
        </div>
      </form>
    </>}
    {completion && <>
      {card && <MemoryCard card={card} playerName={playerName} photo={sessionPhoto} developing />}
      <Speaker text={line} shown={shown} done={done} onSkip={skip} mood={card ? "sparkle" : "happy"} />
      {done && <button className="btn-next" onClick={onNext}>Next scene</button>}
    </>}
    {page.showEnvelope && found && <p className="hidden-note fade-in" role="status">{page.envelopeMessage}</p>}
  </section>;
}
