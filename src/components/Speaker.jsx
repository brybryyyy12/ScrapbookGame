import { useState } from "react";
import { speaker } from "../data/config.js";

// Animated character + speech bubble.
export default function Speaker({ text, shown, done, onSkip, mood = "neutral" }) {
  const base = import.meta.env.BASE_URL;
  const [image, setImage] = useState({ mood, index: 0 });
  const sources = [...new Set([`expressions/${mood}.png`, `expressions/${mood}.jpg`, speaker.image, "boy.png", "boy.jpg"].filter(Boolean))];
  const index = image.mood === mood ? image.index : 0;
  const src = sources[index];

  return (
    <div className="vn-row">
      <div className={`sprite ${done ? "idle" : "talking"}`}>
        {!src ? (
          <div className="sprite-placeholder" role="img" aria-label={speaker.name}>♡</div>
        ) : (
          <img
            key={src /* re-triggers the pop-in animation on every image change */}
            className="sprite-img"
            src={base + src}
            alt={speaker.name}
            onError={() => setImage({ mood, index: index + 1 })}
            draggable="false"
          />
        )}
      </div>

      <button type="button" className="bubble" onClick={onSkip} aria-label={done ? text : "Tap to skip text"}>
        <span className="name-tag">{speaker.name}</span>
        <span className="bubble-text" aria-hidden="true">
          {shown}
          {!done && <span className="caret">|</span>}
        </span>
        {/* invisible full text reserves the height so the bubble doesn't jump while typing */}
        <span className="bubble-text bubble-ghost" aria-hidden="true">{text}</span>
      </button>
      <span className="dialog-announcement" aria-live="polite">{done ? text : ""}</span>
    </div>
  );
}
