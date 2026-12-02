import { useEffect, useState, useCallback } from "react";

// Reveals text one character at a time, like a visual novel. Tap the box to skip.
export default function useTypewriter(text, speed = 28) {
  const [progress, setProgress] = useState({ text, count: 0 });
  const count = progress.text === text ? progress.count : 0;

  useEffect(() => {
    let count = 0;
    setProgress({ text, count });
    const id = setInterval(() => {
      count += 1;
      setProgress((current) => ({ text, count: Math.max(current.text === text ? current.count : 0, count) }));
      if (count >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  const skip = useCallback(() => setProgress({ text, count: text.length }), [text]);

  return { shown: text.slice(0, count), done: count >= text.length, skip };
}
