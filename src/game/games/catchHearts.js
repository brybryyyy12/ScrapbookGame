export function catchTarget(config, retry = false) {
  return retry ? config.retryTarget : config.target;
}

export function catchWon(caught, target) {
  return caught >= target;
}

export function catchExpired(secondsLeft) {
  return secondsLeft <= 0;
}
