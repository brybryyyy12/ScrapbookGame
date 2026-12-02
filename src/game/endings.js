export function computeEnding(state) {
  if (state.flags?.foundEnvelope && state.answers?.["ch5-future"] === "choosing" && state.answers?.["ch6-final"] === "all") return "secret";
  const scores = state.scores ?? {};
  if ((scores.romance ?? 0) >= (scores.thoughtful ?? 0) && (scores.romance ?? 0) >= (scores.playful ?? 0)) return "romantic";
  if ((scores.thoughtful ?? 0) >= (scores.playful ?? 0)) return "safe";
  return "trouble";
}
