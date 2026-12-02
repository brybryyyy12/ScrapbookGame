import { useState } from "react";
import { credits, meetup, speaker } from "../data/config.js";
import { wishSecrets } from "../data/wishSecrets.js";
import useTypewriter from "../game/useTypewriter.js";
import { daysUntilMeetup } from "../game/meetup.js";
import { formatResults } from "../game/results.js";
import CopyMessage from "./CopyMessage.jsx";
import { CouponTickets } from "./CouponBook.jsx";

function MeetupCard() {
  const days = daysUntilMeetup(meetup.date);
  const message = days === null ? "Date: to be announced ♡ (soon)"
    : days < 0 ? "We're finally in the same place ♡"
      : days === 0 ? "We meet today ♡" : `${days} ${days === 1 ? "day" : "days"} until we meet`;
  return <section className="meetup-card">
    <h2>Next co-op session: in person</h2>
    <p>{message}</p>
    {meetup.place && <p>{meetup.place}</p>}
  </section>;
}

export default function CreditsPage({ state, couponProps, wishSession, onRestart }) {
  const [includeQuestion, setIncludeQuestion] = useState(false);
  const [includeMemories, setIncludeMemories] = useState(true);
  const [includeWishes, setIncludeWishes] = useState(true);
  const { found, used } = wishSession.data;
  const lines = credits.map((line) => line.replace(/\{player[12]\}/g, (token) =>
    token === "{player1}" ? speaker.name : state.playerName));
  if (found.length === wishSecrets.length) lines.push("Secrets found: 3/3 ♡");
  const text = lines.join("\n");
  const { shown, done, skip } = useTypewriter(text, 24);
  const hasQuestion = Boolean(state.freeText["ch5-honest"]?.trim());

  return <div className="credits fade-in">
    <h1>Credits</h1>
    <p className="credits-text" aria-hidden={!done}>{shown}</p>
    {!done ? <button className="choice" onClick={skip}>Skip credits</button> : <>
      <MeetupCard />
      <section><h2>Our little coupon book</h2><CouponTickets {...couponProps} /><p className="coupon-tip">Take a screenshot to keep these.</p></section>
      <div className="results-actions">
        {state.memoryCards.length > 0 && <label className="include-question"><input type="checkbox" checked={includeMemories}
          onChange={(event) => setIncludeMemories(event.target.checked)} />Include my memories</label>}
        {used.length > 0 && <label className="include-question"><input type="checkbox" checked={includeWishes}
          onChange={(event) => setIncludeWishes(event.target.checked)} />Include my wishes</label>}
        {hasQuestion && <label className="include-question"><input type="checkbox" checked={includeQuestion}
          onChange={(event) => setIncludeQuestion(event.target.checked)} />Include my question</label>}
        <CopyMessage label="Send results to Player 1" fieldLabel="Results to copy"
          text={formatResults(state, includeQuestion, { includeMemories, includeWishes, usedWishes: used })} />
        <button className="btn-next" onClick={onRestart}>Play again ♡</button>
      </div>
    </>}
  </div>;
}
