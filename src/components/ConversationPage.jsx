import { useState } from "react";
import Speaker from "./Speaker.jsx";
import useTypewriter from "../game/useTypewriter.js";
import { her } from "../data/config.js";
import { focusEditable } from "./CopyMessage.jsx";

export default function ConversationPage({ page, answers, selectedChoiceId, freeText, onChoose, onNext, onText, onTextDone, isLastPage, playerName }) {
  const [revealed, setRevealed] = useState(false);
  const variant = page.variantFrom ? page.variants?.[answers[page.variantFrom]] ?? page.fallback : null;
  const choices = page.type === "scenario" ? variant?.challengeChoices : page.choices;
  const selected = choices?.find((choice) => choice.id === selectedChoiceId);
  const isScenario = page.type === "scenario";
  const isChallenge = page.type === "challenge";
  const isText = page.type === "freetext";
  const rawLine = selected ? (isChallenge && !revealed ? page.pendingText : selected.reaction) : (isScenario ? (variant?.lines ?? page.lines ?? []).join("\n") : isText && selectedChoiceId ? (selectedChoiceId === "written" ? page.writtenReaction : page.skippedReaction) : `${page.kicker ? `${page.kicker} ` : ""}${page.prompt}`);
  const line = rawLine.replaceAll("my love", () => playerName || her.nickname);
  const mood = selected && (!isChallenge || revealed) ? selected.mood : variant?.mood ?? page.mood ?? "neutral";
  const { shown, done, skip } = useTypewriter(line, page.speed ?? 28);
  const textValue = freeText[page.id] ?? "";
  const proceed = () => onNext();
  return <div className={`question ${page.type} fade-in`}>
    {isChallenge && !selected && <p className="challenge-stamp">{page.kicker}</p>}
    <Speaker text={line} shown={shown} done={done} onSkip={skip} mood={mood} />
    {isText && !selectedChoiceId && done && <div className="free-text-area">
      <textarea maxLength={page.maxLength} value={textValue} onFocus={focusEditable}
        onChange={(event) => onText(event.target.value)} aria-label={page.prompt} />
      <div className="text-controls">
        <span>{textValue.length}/{page.maxLength}</span>
        <button className="choice" onClick={() => { onText(""); onTextDone(false); }}>{page.skipLabel}</button>
        <button className="btn-next" onClick={() => onTextDone(true)} disabled={!textValue.trim()}>{page.submitLabel}</button>
      </div>
    </div>}
    {isText && selectedChoiceId === "written" && textValue && <div className="her-reply fade-in"><span className="her-tag">{playerName || her.name}</span><p>{textValue}</p></div>}
    {isText && selectedChoiceId && done && <div className="reaction"><button className="btn-next" onClick={onNext}>{isLastPage ? "Finish this stage" : "Next scene"}</button></div>}
    {isChallenge && selected && !revealed && <div className="challenge-result"><p className="challenge-stamp">{page.kicker}</p><div className="reward-hearts" aria-hidden="true">♡ ♡ ♡</div><p className="reaction-text">{page.resultText}</p><button className="btn-next" onClick={() => setRevealed(true)}>Reveal my reaction</button></div>}
    {choices && !selected && done && <div className="choices fade-in">{choices.map((choice) => <button key={choice.id} className="choice" onClick={() => onChoose(choice)}>{choice.label}</button>)}</div>}
    {selected && <div className="her-reply fade-in"><span className="her-tag">{playerName || her.name}</span><p>{selected.label} ♡</p></div>}
    {selected && done && (!isChallenge || revealed) && <div className="reaction fade-in"><button className="btn-next" onClick={proceed}>{isLastPage ? "Finish this stage" : "Next scene"}</button></div>}
    {isScenario && !choices && done && <div className="reaction"><button className="btn-next" onClick={onNext}>Continue</button></div>}
  </div>;
}
