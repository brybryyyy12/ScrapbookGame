import { lateNightChat } from "./config.js";

export function chatText(developmental = import.meta.env?.DEV, text = lateNightChat) {
  const configured = text.trim();
  if (configured && !configured.toUpperCase().includes("TODO")) return { text: configured, placeholder: false };
  return developmental
    ? { text: "Add a late-night chat snippet in config.js.", placeholder: true }
    : { text: null, placeholder: false };
}

export function lateNightChatVisible(developmental = import.meta.env?.DEV, text = lateNightChat) {
  return Boolean(chatText(developmental, text).text);
}
