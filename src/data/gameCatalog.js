export const gameCatalog = {
  "catch-hearts": { title: "Catch the Hearts", icon: "♥", bonus: true, date: true },
  "memory-match": { title: "Memory Match", icon: "✦" },
  rps: { title: "Rock Paper Scissors", icon: "✂︎" },
  "rps-rematch": { title: "Rock Paper Scissors Rematch", icon: "✂︎" },
  "connect-signal": { title: "Connect the Signal", icon: "⌁", bonus: true, added: true },
  "catch-popcorn": { title: "Catch the Popcorn", icon: "✦", bonus: true, date: true, added: true },
  "swat-ants": { title: "Swat the Ants", icon: "✿", bonus: true, date: true, added: true },
  "pick-path": { title: "Pick the Path", icon: "♥", bonus: true, date: true, added: true },
  "steal-fries": { title: "Steal the Fries", icon: "🍟", bonus: true, added: true },
  trivia: { title: "Player 1 Trivia", icon: "?", bonus: true, added: true },
  constellation: { title: "Constellation Heart", icon: "✧", bonus: true, added: true },
};

export const BONUS_HEART_TOTAL = 5;

export function isBonusGame(id) {
  return Object.hasOwn(gameCatalog, id) && gameCatalog[id].bonus === true;
}
