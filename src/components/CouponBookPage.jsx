import Speaker from "./Speaker.jsx";
import useTypewriter from "../game/useTypewriter.js";
import { CouponTickets } from "./CouponBook.jsx";

export default function CouponBookPage({ page, couponProps, onNext }) {
  const { shown, done, skip } = useTypewriter(page.line);
  return <div className="coupon-page fade-in">
    <Speaker text={page.line} shown={shown} done={done} onSkip={skip} mood="sparkle" />
    <h2 className="prompt">Our little coupon book</h2>
    <CouponTickets {...couponProps} />
    <p className="coupon-tip">Take a screenshot to keep these.</p>
    {done && <button className="btn-next" onClick={onNext}>Next scene</button>}
  </div>;
}
