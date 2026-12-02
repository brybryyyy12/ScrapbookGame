export function connectStar(progress, star, count) {
  return progress < count && star === progress ? progress + 1 : progress;
}

export function constellationComplete(progress, count) {
  return progress === count;
}

export const heartStars = [
  [50, 24], [31, 11], [13, 21], [10, 43], [25, 63],
  [50, 87], [75, 63], [90, 43], [87, 21], [69, 11],
];
