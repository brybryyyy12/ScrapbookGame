import { useEffect, useRef, useState } from "react";
import { combineWishData, findWish, readWishProgress, resetWishesFromQuery, saveWishProgress, useWishToken, wishStorageKey } from "./wishes.js";

export default function useWishSession() {
  const [session, setSession] = useState(() => readWishProgress());
  const [notice, setNotice] = useState(null);
  const current = useRef(session);
  const resetChecked = useRef(false);

  const update = (next) => {
    current.current = next;
    setSession(next);
  };

  useEffect(() => {
    if (!resetChecked.current) {
      resetChecked.current = true;
      const reset = resetWishesFromQuery(window.location.search);
      if (reset) {
        update(reset);
        setNotice({ text: "Wish data cleared" });
        const url = new URL(window.location.href);
        url.searchParams.delete("resetWishes");
        window.history.replaceState(window.history.state, "", url);
      }
    }
    const sync = (event) => {
      if (event.key === wishStorageKey || event.key === null) update(readWishProgress());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const transact = (change) => {
    const saved = readWishProgress();
    const before = combineWishData(saved.data, current.current.data);
    const after = change(before);
    const persistent = after === before ? saved.persistent && current.current.persistent : saveWishProgress(after);
    update({ data: after, persistent });
    return after === before ? null : after;
  };

  return {
    ...session,
    notice,
    reveal(id) {
      if (!transact((data) => findWish(data, id))) return false;
      setNotice({ text: "You found a secret wish ♡", gold: true });
      return true;
    },
    spend(tokenId, text) {
      return transact((data) => useWishToken(data, tokenId, text))?.used.at(-1) ?? null;
    },
  };
}
