import Speaker from "./Speaker.jsx";
import useTypewriter from "../game/useTypewriter.js";
import { couponRewards, coupons } from "../data/config.js";
import { CouponTicket } from "./CouponBook.jsx";

export default function RewardPage({ page, couponProps, onNext }) {
  const couponId = page.rewardFor ? couponRewards[page.rewardFor] : page.couponId;
  const coupon = coupons.find((item) => item.id === couponId && couponProps.couponIds.includes(couponId));
  const line = coupon?.rewardLine ?? page.line ?? "Here's a little promise from me.";
  const { shown, done, skip } = useTypewriter(line);
  return <div className="reward-page fade-in">
    <div className="reward-hearts" aria-hidden="true">♡ ♡ ♡ ♡ ♡</div>
    <p className="reward-stamp">Congratulations!</p>
    <Speaker text={line} shown={shown} done={done} onSkip={skip} mood={coupon?.rewardLine ? "sparkle" : "happy"} />
    {coupon && <CouponTicket coupon={coupon} redeemedCouponIds={couponProps.redeemedCouponIds} onRedeem={couponProps.onRedeem} reward />}
    {done && <button className="btn-next" onClick={onNext}>Keep going</button>}
  </div>;
}
