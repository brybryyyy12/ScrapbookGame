import { constellationLine } from "./config.js";

export const connectSignal = {
  id: "ch1-connect-signal", type: "game", gameId: "connect-signal", mood: "cool",
  intro: "Calibrating the connection... I think we can get a stronger signal if we hook up these pipes.",
  instruction: "Rotate the pipes until the left and right terminals connect.",
  config: { hintAfterSeconds: 30, skipAfterSeconds: 45 },
  winLine: "There you are. That signal's coming through loud and clear ♡",
  loseLine: "If the signal's being stubborn, we can leave the wires alone.",
  skipLine: "If the signal's being stubborn, we can leave the wires alone.",
  progressLine: "That looks promising. I'll hold this end steady.", progressMood: "sparkle",
};

export const dateGames = [
  {
    id: "ch2-popcorn", type: "game", gameId: "catch-popcorn", mood: "teasing",
    when: { answer: { id: "ch2-day", equals: "movie" } },
    intro: "I was going to pass you the popcorn. Somehow, this happened instead.",
    instruction: "Move your basket under the falling popcorn. Use your pointer or the arrow keys.",
    config: { seconds: 20, target: 10, retryTarget: 7, spawnEveryMs: 620, fallSpeed: 12, popcorn: true },
    missLine: "We'll call that one part of the floor's share.",
    winLine: "You saved our movie snacks. Now I owe you first pick of the blanket.",
    loseLine: "Let's try a smaller batch. I'll throw it a little less dramatically.",
    progressLine: "Okay, those are definitely yours now.", progressMood: "happy",
  },
  {
    id: "ch2-ants", type: "game", gameId: "swat-ants", mood: "confused",
    when: { answer: { id: "ch2-day", equals: "picnic" } },
    intro: "I didn't invite the ants. Can you keep them away from our sandwiches?",
    instruction: "Tap each ant before it moves. You can also focus it and press Space or Enter.",
    config: { seconds: 20, target: 12, retryTarget: 8, visibleMs: 1200, reducedVisibleMs: 1800, respawnMs: 180, spots: 9 },
    winLine: "Sandwiches secured. I guess that means I still owe you a bite.",
    loseLine: "They're quick. Fewer ants this time, just for you.",
    progressLine: "I think they're starting to get the message.", progressMood: "happy",
  },
  {
    id: "ch2-path", type: "game", gameId: "pick-path", mood: "wink",
    when: { answer: { id: "ch2-day", equals: "explore" } },
    intro: "Meet me on the other side. If you take a wrong turn, just pretend it was the scenic route.",
    instruction: "Tap an open space next to you, swipe, or use the arrow keys to reach Player 1.",
    config: { skipAfterSeconds: 45, swipeThreshold: 22 },
    winLine: "You found me. I would've happily taken the long way with you.",
    loseLine: "We can meet here instead. I'll come to you.",
    skipLine: "We can meet here instead. I'll come to you.",
    progressLine: "I think I hear you getting closer.", progressMood: "sparkle",
  },
];

export const stealFries = {
  id: "ch4-fries", type: "game", gameId: "steal-fries", mood: "pout",
  intro: "Those are my fries. I know you heard me.",
  instruction: "Tap the plate or press Space or Enter to steal fries before time runs out.",
  config: { seconds: 10, target: 20, retryTarget: 12 },
  winLine: "You took all of those? Next time I'm ordering two. I know you'll steal from both.",
  loseLine: "Okay, I'll go easy. You can have a smaller pile this time.",
  progressLine: "Hey, I was saving those crispy ones!", progressMood: "shocked",
};

export const playerTrivia = {
  id: "ch5-trivia", type: "game", gameId: "trivia", mood: "cool",
  intro: "Before we plan our trip, let's see how well you know the person packing the snacks.",
  instruction: "Get three out of five right. If you miss, I'll give you another shot at those questions.",
  config: { required: 3, skipAfterSeconds: 45 },
  winLine: "You know me pretty well. That's both sweet and a little alarming.",
  loseLine: "Want another go? I'll only ask the ones you missed.",
  mercyLine: "I'll accept that. I'd still pick you for my team.",
};

export const constellation = {
  id: "ch5-constellation", type: "game", gameId: "constellation", mood: "sparkle",
  intro: "Before I ask you one more thing, can we make something together?",
  instruction: "Tap the stars in order to trace a heart. Numbers appear if you pause.",
  config: { hintAfterSeconds: 10, skipAfterSeconds: 45 },
  winLine: constellationLine,
  loseLine: "We can leave some of the stars where we found them.",
  skipLine: "We can leave some of the stars where we found them.",
  progressLine: "I can see the shape starting to come together.", progressMood: "happy",
};
