import { useEffect, useRef, useState } from "react";
import { speaker } from "../data/config.js";
import { chatText } from "../data/chatText.js";
import useTypewriter from "../game/useTypewriter.js";
import Speaker from "./Speaker.jsx";

export function ChatPage({ page, onNext }) {
  const memory = chatText();
  const messages = memory.text && !memory.placeholder ? memory.text.split("\n").filter(Boolean) : page.lines;
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count >= messages.length) return;
    const timer = setTimeout(() => setCount(count + 1), 620);
    return () => clearTimeout(timer);
  }, [count, messages.length]);
  return <section className="late-chat fade-in">
    <h1>{speaker.name}</h1>
    <div className="chat-messages" aria-live="polite">
      {messages.slice(0, count).map((message, index) => <p key={index}>{message}</p>)}
    </div>
    {memory.placeholder && <p className="todo-note"><b className="todo-badge">fill me in</b> {memory.text}</p>}
    {count < messages.length
      ? <button className="choice chat-dots" onClick={() => setCount(messages.length)} aria-label="Show all messages">···</button>
      : <button className="btn-next" onClick={onNext}>Continue</button>}
  </section>;
}

export function SliderPage({ page, selectedChoiceId, savedValue, playerName, onChoose, onNext }) {
  const [value, setValue] = useState(savedValue ?? 50);
  const selected = page.choices.find((choice) => choice.id === selectedChoiceId);
  const text = selected?.reaction ?? page.prompt;
  const { shown, done, skip } = useTypewriter(text);
  return <section className="slider-scene fade-in">
    <Speaker text={text} shown={shown} done={done} onSkip={skip} mood={selected?.mood ?? page.mood} />
    {!selected && done && <div className="clingy-slider">
      <label htmlFor="clingy-rating">Clingy rating <output>{value}</output></label>
      <input type="range" id="clingy-rating" value={value} min="0" max="100" onChange={(event) => setValue(event.target.valueAsNumber)} />
      <button className="btn-next" onClick={() => onChoose(page.choices.find((choice) => value <= choice.max), value)}>Lock in my answer</button>
    </div>}
    {selected && <div className="her-reply"><span className="her-tag">{playerName}</span><p>{value} / 100</p></div>}
    {selected && done && <button className="btn-next" onClick={onNext}>Finish this stage</button>}
  </section>;
}

export function WaxSealPage({ page, onNext }) {
  const timer = useRef(null);
  const [holding, setHolding] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  const cancel = () => {
    clearTimeout(timer.current);
    setHolding(false);
  };
  return <section className="seal-scene fade-in">
    <h1>{page.title}</h1>
    <p>{page.hint}</p>
    <div className="seal-envelope"><button className={`wax-seal${holding ? " holding" : ""}`} aria-label="Open wax seal"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        setHolding(true);
        timer.current = setTimeout(onNext, 1200);
      }} onPointerUp={cancel} onPointerCancel={cancel} onLostPointerCapture={cancel}
      onClick={(event) => { if (event.detail === 0) onNext(); }}>♡</button></div>
    <button className="btn-next" onClick={onNext}>Open</button>
  </section>;
}
