import { useEffect, useRef } from "react";
import { coupons } from "../data/config.js";
import Wishes from "./Wishes.jsx";
import { bonusHeartLabel } from "../game/bonusHearts.js";
import { formatCouponRedemption } from "../game/results.js";
import CopyMessage from "./CopyMessage.jsx";

export function CouponTicket({ coupon, redeemedCouponIds, onRedeem, reward = false }) {
  const Heading = reward ? "h2" : "h3";
  return <article className={`coupon-ticket${coupon.grand ? " grand-ticket" : ""}${reward ? " reward-ticket" : ""}`}>
    <span className="coupon-stamp">VALID FOREVER</span>
    <Heading>{coupon.title}</Heading>
    <p>{coupon.note}</p>
    {redeemedCouponIds.includes(coupon.id) && <span className="coupon-redeemed">Redeemed</span>}
    <CopyMessage text={formatCouponRedemption(coupon.title)} label="Redeem"
      fieldLabel={`Redemption message for ${coupon.title}`} onCopy={() => onRedeem(coupon.id)}
      deliveryNote="Paste and send the message to me so I get it ♡" />
  </article>;
}

export function CouponTickets({ couponIds, ...ticketProps }) {
  const won = coupons.filter((coupon) => couponIds.includes(coupon.id));
  if (won.length === 0) return <p className="coupon-empty">No coupons yet. Our little adventure is just beginning.</p>;
  return <div className="coupon-grid">{won.map((coupon) => <CouponTicket key={coupon.id} coupon={coupon} {...ticketProps} />)}</div>;
}

export default function CouponBook({ couponProps, bonusHearts, wishSession, open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} className="coupon-dialog" aria-labelledby="coupon-book-title"
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.target === event.currentTarget && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) onClose();
    }}>
      <header className="coupon-dialog-header">
        <h2 id="coupon-book-title">Our little coupon book</h2>
        <button className="coupon-close" type="button" onClick={onClose} aria-label="Close coupon book">×</button>
      </header>
      <CouponTickets {...couponProps} />
      <p className="coupon-tip">Take a screenshot to keep these.</p>
      <p className="bonus-heart-count"><span aria-hidden="true">♡</span> {bonusHeartLabel(bonusHearts)}</p>
      {open && <Wishes session={wishSession} />}
  </dialog>;
}
