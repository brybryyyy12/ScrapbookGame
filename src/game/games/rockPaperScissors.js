export const MOVES = ["rock", "paper", "scissors"];

export function resolveRound(player, opponent) {
  if (!MOVES.includes(player) || !MOVES.includes(opponent)) throw new RangeError("Unknown RPS move");
  if (player === opponent) return "tie";
  if ((player === "rock" && opponent === "scissors") || (player === "paper" && opponent === "rock") || (player === "scissors" && opponent === "paper")) return "win";
  return "loss";
}

export function bestOfThreeResult(rounds) {
  const wins = rounds.filter((round) => round === "win").length;
  const losses = rounds.filter((round) => round === "loss").length;
  if (wins >= 2) return "win";
  if (losses >= 2) return "loss";
  if (rounds.length >= 3) return wins > losses ? "win" : wins < losses ? "loss" : "tie";
  return null;
}

export function rematchOpponentMove(playerMove) {
  if (!MOVES.includes(playerMove)) throw new RangeError("Unknown RPS move");
  return ({ rock: "scissors", paper: "rock", scissors: "paper" })[playerMove];
}
