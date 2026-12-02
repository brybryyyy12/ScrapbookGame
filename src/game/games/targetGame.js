import { catchExpired, catchTarget as targetFor, catchWon } from "./catchHearts.js";

export { targetFor };

export function targetOutcome(points, secondsLeft, config, retry = false) {
  if (catchWon(points, targetFor(config, retry))) return "win";
  if (catchExpired(secondsLeft)) return "expired";
  return null;
}

export function nextAntSpot(count, previous, random = Math.random) {
  if (count <= 1) return 0;
  const lastExists = previous >= 0 && previous < count;
  const index = Math.floor(random() * (count - (lastExists ? 1 : 0)));
  return lastExists && index >= previous ? index + 1 : index;
}
