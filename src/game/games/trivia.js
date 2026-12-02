export const TRIVIA_COUNT = 5;

export function validTrivia(questions) {
  return Array.isArray(questions) && questions.length === TRIVIA_COUNT && questions.every((item) =>
    typeof item?.q === "string" && item.q.trim() &&
    Array.isArray(item.choices) && item.choices.length === 3 &&
    item.choices.every((choice) => typeof choice === "string" && choice.trim()) &&
    Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.choices.length &&
    [item.right, item.wrong].every((line) => typeof line === "string" && line.trim()));
}

export function playableTrivia(questions) {
  return validTrivia(questions) && !questions.some((item) =>
    [item.q, ...item.choices, item.right, item.wrong].some((line) => line.toUpperCase().includes("TODO")));
}

export function triviaVisible(questions, dev = Boolean(import.meta.env?.DEV)) {
  return dev || playableTrivia(questions);
}

export function missedTrivia(questions, answers) {
  return questions.flatMap((item, index) => answers[index] === item.answer ? [] : [index]);
}

export function gradeTrivia(questions, answers) {
  return questions.length - missedTrivia(questions, answers).length;
}

export function triviaPassed(score, required = 3) {
  return score >= required;
}

export function triviaOutcome(questions, answers, retried, required) {
  if (triviaPassed(gradeTrivia(questions, answers), required)) return "win";
  return retried ? "mercy" : "retry";
}
