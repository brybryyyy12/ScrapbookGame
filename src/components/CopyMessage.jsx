import { useLayoutEffect, useRef, useState } from "react";
import { copyResults } from "../game/results.js";

export function focusEditable(event) {
  const field = event.currentTarget;
  if (!window.matchMedia("(pointer: coarse)").matches) return;
  requestAnimationFrame(() => {
    if (document.activeElement === field) field.scrollIntoView({ block: "nearest" });
  });
}

export default function CopyMessage({ text, label, fieldLabel, primary = false, onCopy, deliveryNote }) {
  const [result, setResult] = useState(null);
  const field = useRef(null);
  const currentResult = result?.text === text ? result : null;
  const manual = currentResult && !currentResult.copied;

  const select = () => {
    field.current?.focus();
    field.current?.select();
  };
  useLayoutEffect(() => {
    if (manual) select();
  }, [currentResult, manual]);

  return <div className="copy-message">
    <button className={primary ? "btn-next" : "choice"} type="button" onClick={async () => {
      onCopy?.();
      const copied = await copyResults(text);
      setResult({ text, copied });
    }}>{label}</button>
    <p role="status">{currentResult && (currentResult.copied ? "Copied! Paste it to me ♡" : "Press Ctrl+C / long-press to copy")}</p>
    {currentResult && deliveryNote && <small>{deliveryNote}</small>}
    {manual && <textarea ref={field} readOnly value={text} aria-label={fieldLabel} onFocus={focusEditable} />}
  </div>;
}
