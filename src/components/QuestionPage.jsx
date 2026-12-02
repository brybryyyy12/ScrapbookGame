import Speaker from "./Speaker.jsx";
import useTypewriter from "../game/useTypewriter.js";
import { her } from "../data/config.js";

// Flow: he asks (typewriter) -> her choices appear -> she picks -> he reacts (typewriter) -> Next.
export default function QuestionPage({ page, selectedChoiceId, onChoose, onNext, isLastPage, playerName }) {
  const selected = page.choices.find((c) => c.id === selectedChoiceId);
  const rawLine = selected ? selected.reaction : `${page.kicker ? `${page.kicker} ` : ""}${page.prompt}`;
  const line = rawLine.replaceAll("my love", () => playerName || her.nickname);
  const mood = selected ? selected.mood ?? "neutral" : page.mood ?? "neutral";
  const { shown, done, skip } = useTypewriter(line);

  return (
    <div className="question fade-in">
      <Speaker text={line} shown={shown} done={done} onSkip={skip} mood={mood} />

      {!selected && done && (
        <div className="choices fade-in">
          {page.choices.map((choice) => (
            <button key={choice.id} className="choice" onClick={() => onChoose(choice)}>
              {choice.label}
            </button>
          ))}
          {page.hint && <p className="hint">{page.hint.replaceAll("my love", () => playerName || her.nickname)}</p>}
        </div>
      )}

      {selected && (
        <div className="her-reply fade-in">
          <span className="her-tag">{playerName || her.name}</span>
          <p>{selected.label} ♡</p>
        </div>
      )}

      {selected && done && (
        <div className="reaction fade-in">
          <button className="btn-next" onClick={onNext}>
            {page.type === "finalQuestion" ? "Connect" : isLastPage ? "Finish this stage" : "Next scene"}
          </button>
        </div>
      )}
    </div>
  );
}
