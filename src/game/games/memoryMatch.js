export function createMemoryDeck(pairs = 6, random = Math.random) {
  const cards = Array.from({ length: pairs }, (_, pair) => [
    { id: `${pair}-a`, pair },
    { id: `${pair}-b`, pair },
  ]).flat();
  for (let index = cards.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [cards[index], cards[swap]] = [cards[swap], cards[index]];
  }
  return cards;
}

export function isPair(first, second) {
  return Boolean(first && second && first.id !== second.id && first.pair === second.pair);
}

export function allPairsFound(cards, matchedIds) {
  return cards.length > 0 && cards.every((card) => matchedIds.has(card.id));
}

export function revealMatchedMemory(memoryCards, matchIndex, genericLines) {
  const card = memoryCards[matchIndex];
  return card ? { card } : { text: genericLines[matchIndex - memoryCards.length] };
}
