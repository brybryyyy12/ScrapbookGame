import { useState } from "react";
import { trivia } from "../data/config.js";
import { gradeTrivia, missedTrivia, playableTrivia, triviaOutcome, TRIVIA_COUNT } from "../game/games/trivia.js";

export default function TriviaGame({ page, onFinish, onFailed, onReaction }) {
  const [indices, setIndices] = useState(() => Array.from({ length: TRIVIA_COUNT }, (_, index) => index));
  const [cursor, setCursor] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [retried, setRetried] = useState(false);
  const [offerRetry, setOfferRetry] = useState(false);

  if (!playableTrivia(trivia)) return import.meta.env.DEV ? <div className="trivia-placeholder">
    <b className="todo-badge">fill me in</b>
    <p>Replace the five sample questions and choices in config.js to play Trivia.</p>
    <button type="button" className="choice" onClick={() => onFinish("skip")}>Skip unfinished trivia</button>
  </div> : null;

  const index = indices[cursor];
  const question = trivia[index];
  const choose = (choice) => {
    if (selected !== null) return;
    setSelected(choice);
    setAnswers({ ...answers, [index]: choice });
    const correct = choice === question.answer;
    onReaction({ line: correct ? question.right : question.wrong, mood: correct ? "happy" : "teasing" });
  };
  const advance = () => {
    if (cursor < indices.length - 1) {
      setCursor(cursor + 1);
      setSelected(null);
      onReaction(null);
      return;
    }
    const outcome = triviaOutcome(trivia, answers, retried, page.config.required);
    if (outcome === "retry") {
      setOfferRetry(true);
      onFailed();
      onReaction({ line: page.loseLine, mood: "teasing" });
    } else {
      onFinish("win", undefined, outcome === "mercy" ? page.mercyLine : undefined);
    }
  };
  const retryMissed = () => {
    setIndices(missedTrivia(trivia, answers));
    setCursor(0);
    setSelected(null);
    setRetried(true);
    setOfferRetry(false);
    onReaction(null);
  };

  return <div className="trivia-game">
    <p className="trivia-count">
      <span>{retried ? "Retry" : "Question"} {cursor + 1} / {indices.length}</span>
      <strong>{gradeTrivia(trivia, answers)} / {trivia.length} correct</strong>
    </p>
    {offerRetry
      ? <button type="button" className="btn-next" onClick={retryMissed}>Retry missed questions</button>
      : <>
        <h2>{question.q}</h2>
        <div className="choices">{question.choices.map((choice, i) => <button type="button" key={i}
          className={`choice${selected === i ? " trivia-selected" : ""}`} disabled={selected !== null} onClick={() => choose(i)}>
          {choice}{selected === i && <span>{i === question.answer ? "Correct" : "Your pick"}</span>}
        </button>)}</div>
        {selected !== null && <button type="button" className="btn-next" onClick={advance}>
          {cursor < indices.length - 1 ? "Next question" : "Check score"}
        </button>}
      </>}
  </div>;
}
