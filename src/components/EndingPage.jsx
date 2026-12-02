import { useRef, useState } from "react";
import Speaker from "./Speaker.jsx";
import useTypewriter from "../game/useTypewriter.js";
import { endings } from "../data/endingScenes.js";
import { coupons, goodnightAudio } from "../data/config.js";
import MemoryCard from "./MemoryCard.jsx";
import Wishes from "./Wishes.jsx";
import { bonusNote } from "../game/bonusHearts.js";
import { endingRewardIds } from "../game/coupons.js";
import { CouponTickets } from "./CouponBook.jsx";

function GoodnightNote() {
  const audio = useRef(null);
  const [ready, setReady] = useState(false);
  return <>
    <p className="hidden-note" lang="zh">晚安乖乖 ♡</p>
    {goodnightAudio && <audio ref={audio} src={import.meta.env.BASE_URL + goodnightAudio} preload="metadata"
      onLoadedMetadata={() => setReady(true)} onError={() => setReady(false)} />}
    {ready && <button className="choice goodnight-audio" onClick={() => {
      audio.current.play().catch(() => setReady(false));
    }}>Tap to hear it</button>}
  </>;
}

export default function EndingPage({ ending, playerName, memoryCards, memoryPhotos, bonusHearts, couponProps, wishSession, onCredits }) {
  const item = endings[ending] ?? endings.romantic;
  const note = bonusNote(bonusHearts);
  const { shown, done, skip } = useTypewriter(item.quote, 36);
  const endingRewards = endingRewardIds(bonusHearts).filter((id) => couponProps.couponIds.includes(id));
  const rewardLine = coupons.filter((coupon) => endingRewards.includes(coupon.id)).map((coupon) => coupon.rewardLine).filter(Boolean).join("\n");
  const reward = useTypewriter(done ? rewardLine : "");
  return <div className={`ending ending-${ending} fade-in`}>
    <h1>{item.title}</h1>
    <Speaker text={item.quote} shown={shown} done={done} onSkip={skip} mood={item.mood} />
    {done && <>
      <p className="ending-outro">{item.outro.replace("{name}", () => playerName)}</p>
      {ending === "secret" ? <GoodnightNote />
        : <p className="secret-hint">A faint outline marks a file still tucked away...</p>}
      {memoryCards.length > 0 && <section className="memory-wall">
        <h2>Memory Wall</h2>
        <div className="memory-wall-grid">
          {memoryCards.map((card) => <MemoryCard key={card.id} card={card} playerName={playerName} photo={memoryPhotos[card.id]} />)}
        </div>
      </section>}
      {note && <section className="bonus-note">
        <h2>{note.title}</h2>
        {note.placeholder && <b className="todo-badge">fill me in</b>}
        <p>{note.text}</p>
      </section>}
      <section className="ending-coupons">
        <h2>Our little coupon book</h2>
        {rewardLine && <Speaker text={rewardLine} shown={reward.shown} done={reward.done} onSkip={reward.skip} mood="sparkle" />}
        <CouponTickets {...couponProps} />
      </section>
      <Wishes session={wishSession} />
      <button className="btn-next" onClick={onCredits}>View credits</button>
    </>}
  </div>;
}
