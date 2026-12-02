import { useState } from "react";
import { speaker } from "../data/config.js";
import Speaker from "./Speaker.jsx";
import useTypewriter from "../game/useTypewriter.js";
import { MOVES, bestOfThreeResult, rematchOpponentMove, resolveRound } from "../game/games/rockPaperScissors.js";

const names = { rock: "Rock", paper: "Paper", scissors: "Scissors" };
const roundLabels = { win: "You won this round", loss: speaker.name + " won this round", tie: "Round tied" };
const matchLabels = { win: "You won the match", loss: speaker.name + " won the match", tie: "Match tied" };

function MoveIcon({ move }) {
  return <span className={"rps-icon rps-icon--" + (move ?? "waiting")} aria-hidden="true">
    {move === "scissors" ? "✂︎" : move ? null : "·"}
  </span>;
}

function MoveCard({ label, move }) {
  return <div className="rps-pick">
    <span>{label}</span>
    <MoveIcon move={move} />
    <strong>{names[move] ?? "Waiting"}</strong>
  </div>;
}

export function RpsSummary({ rounds, maxRounds, result }) {
  const latest = rounds.at(-1);
  const playerWins = rounds.filter((round) => round.outcome === "win").length;
  const opponentWins = rounds.filter((round) => round.outcome === "loss").length;

  return <div className="rps-summary">
    <div className="rps-score">
      <span>You <strong>{playerWins}</strong></span>
      <span>{result ? matchLabels[result] : "Round " + (rounds.length || 1) + " of " + maxRounds}</span>
      <span><strong>{opponentWins}</strong> {speaker.name}</span>
    </div>
    <div className="rps-reveal" role="status">
      <div className="rps-duel">
        <MoveCard label="Your move" move={latest?.playerMove} />
        <span className="rps-versus" aria-hidden="true">VS</span>
        <MoveCard label={speaker.name + "'s move"} move={latest?.opponentMove} />
      </div>
      {latest && <p className={"rps-round-result rps-round-result--" + latest.outcome}>{roundLabels[latest.outcome]}</p>}
    </div>
    {result && <ol className="rps-history" aria-label="Round history">
      {rounds.map((round, index) => <li key={index}>
        <span>Round {index + 1}</span>
        <strong>{names[round.playerMove]} <span>vs</span> {names[round.opponentMove]}</strong>
        <span>{roundLabels[round.outcome]}</span>
      </li>)}
    </ol>}
  </div>;
}

export default function RpsGame({ page, onFinish }) {
  const [rounds, setRounds] = useState([]);
  const rematch = page.gameId === "rps-rematch";
  const latest = rounds.at(-1);
  const roundLine = latest ? page.roundLines[latest.outcome] : "";
  const roundMood = latest?.outcome === "win" ? "shocked" : latest?.outcome === "loss" ? "cool" : "speechless";
  const { shown, done, skip } = useTypewriter(roundLine, 24);
  const matchResult = rematch ? latest?.outcome : bestOfThreeResult(rounds.map((round) => round.outcome));

  const play = (playerMove) => {
    if (!done || matchResult) return;
    const opponentMove = rematch ? rematchOpponentMove(playerMove) : MOVES[Math.floor(Math.random() * MOVES.length)];
    const outcome = resolveRound(playerMove, opponentMove);
    setRounds([...rounds, { playerMove, opponentMove, outcome }]);
  };
  return <div className="rps-game">
    <RpsSummary rounds={rounds} maxRounds={page.config.rounds} />
    {!matchResult && <div className="rps-controls">
      <p>{rounds.length ? "Choose your move for round " + (rounds.length + 1) : "Choose your move"}</p>
      <div className="rps-moves">
        {MOVES.map((move) => <button key={move} className="rps-move" type="button" onClick={() => play(move)}
          disabled={!done} aria-label={"Choose " + move}><MoveIcon move={move} />{names[move]}</button>)}
      </div>
    </div>}
    {latest && <Speaker text={roundLine} shown={shown} done={done} onSkip={skip} mood={roundMood} />}
    {matchResult && done && <button className="btn-next" type="button" onClick={() => onFinish(matchResult, rounds)}>See result</button>}
  </div>;
}
