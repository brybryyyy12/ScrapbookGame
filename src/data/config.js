// Edit these to personalise the speaker (you).
export const speaker = {
  name: "Bry", // TODO: your name or nickname, shown on the dialog name tag
  // Fallback character image. Put it in public/ and update the path here.
  image: "expressions/boy.jpg",
};

export const her = { name: "you", nickname: "baby" }; // TODO: personalise her name and nickname
export const lobbySecretHint = "There might be a few secrets hiding in this game ♡";

// Optional. Leave these blank until you have real details to share.
export const distanceKm = null;
export const meetup = { date: "", place: "" }; // YYYY-MM-DD in the player's calendar
export const goodnightAudio = ""; // optional path under public/, for example "audio/goodnight.mp3"

export const bonus = {
  heartsNeeded: 4,
  title: "Bonus: a note from Player 1",
  text: "TODO: write a short private note for her ♡",
};

// Science-themed trivia. The answer is a zero-based choice index.
export const trivia = [
  { q: "About how old is the universe, according to current measurements?", choices: ["13.8 billion years", "4.6 billion years", "138 billion years"], answer: 0, right: "You got it. The universe has had quite a head start.", wrong: "Not quite. The best estimate is about 13.8 billion years." },
  { q: "What does the Big Bang theory describe?", choices: ["The expansion of the universe from an earlier hot, dense state", "An explosion into empty space from one central point", "The moment our solar system formed"], answer: 0, right: "Exactly. Space itself has been expanding.", wrong: "Close idea, but it describes space expanding from a hot, dense early universe." },
  { q: "Why do stars appear to twinkle when we look up from Earth?", choices: ["Our atmosphere bends their light as it moves", "They rapidly switch on and off", "Their light flickers as it crosses space"], answer: 0, right: "Right. Earth's atmosphere makes the starlight shimmer.", wrong: "It's our atmosphere shifting the starlight, not the stars flickering." },
  { q: "What is the event horizon of a black hole?", choices: ["The boundary beyond which light cannot escape", "A bright ring made of solid material", "The point where a star begins to shine"], answer: 0, right: "Correct. Cross that boundary and even light cannot get back out.", wrong: "It's the boundary beyond which nothing, including light, can escape." },
  { q: "How can astronomers find some planets orbiting distant stars?", choices: ["They detect a tiny dip in the star's brightness as a planet passes in front", "They hear the planet's radio signal", "They see the planet block all the star's light"], answer: 0, right: "That's it. A tiny, repeated dip can reveal an orbiting planet.", wrong: "Some planets reveal themselves by causing a tiny dip in their star's brightness." },
];

export const constellationLine = "I like the idea of us looking up at the same sky. This little heart can be ours ♡";

// Each line appears as its own message in the Chapter 5 chat.
export const lateNightChat = [
  "Okay, I'm really going to sleep this time.",
  "Wait. One more thing.",
  "I like hearing about the little parts of your day. Even the bits you think are boring.",
  "If I were there, I'd probably still be asking for five more minutes with you.",
  `Goodnight, ${her.nickname} ♡`,
].join("\n");

export const wishes = {
  terms: "Ask me for anything. I mean it ♡",
  tokensFromSecrets: 1,
  lines: {
    received: "Wish received. I always keep my promises.",
    alreadyUsed: "You already used that one ♡",
  },
};

export const credits = [
  "Player 1: {player1}",
  "Player 2: {player2}",
  "Co-op distance covered: 100%",
  "Special thanks: you ♡",
];

// Edit these real promises and the game-to-coupon mapping before sharing.
export const coupons = [
  { id: "call", title: 'One "good morning" call, any day', note: "Whenever you want, I'm there." },
  { id: "gamenight", title: "You choose our next game night", note: "I promise not to complain. Much." },
  { id: "songdedication", title: "Song dedication", note: "A playlist made for you, with a note on why each song is there.",
    rewardLine: "I get to make you a playlist now. I'll tell you why I picked every song." },
  { id: "singforyou", title: "A song, sung by me", note: "You pick the song and I'll sing it for you on a call.",
    rewardLine: "You pick the song, baby. I'll sing it for you, even if I get a little shy." },
  { id: "bedtime", title: "Bedtime story call", note: "I'll read to you or just talk until you fall asleep.",
    rewardLine: "Next time you're sleepy, let me read you something. I'd like to be there while you drift off." },
  { id: "meetup", title: "Our first date in person", note: "The grand prize. Valid forever.", grand: true },
];

export const couponRewards = {
  "catch-hearts": "gamenight",
  rps: "call",
  "rps-rematch": "call",
  constellation: "songdedication",
  "bonus-hearts": "singforyou",
  "ch5-chat": "bedtime",
};

// Add optional filenames under public/photos/. Missing images use the scrapbook placeholder.
export const photos = {
  matchPairs: ["pair1", "pair2", "pair3", "pair4", "pair5", "pair6"],
};

export const matchMessages = [
  "I look forward to our next conversation.",
  "Let's keep finding little ways to make each other smile.",
  "You make the distance feel a little smaller.",
  "We can take our time getting to know each other.",
  "I'm glad we get to share our days, even from afar.",
  "There are so many things we can look forward to together.",
];

export const gameMessages = {
  memoryMismatch: "I think those two are still hiding from each other.",
  catchCloud: "That cloud was just checking on you.",
};

export const connectionLines = [
  "Connecting to Player 1...",
  "Searching for signal...",
  "Signal: weak ♡",
  "Signal: getting stronger...",
  "Connected.",
];

export const stageStatus = [
  "invite received", "sharing a signal", "opening memory files",
  "friendly rivalry detected", "planning our next session", "almost there ♡",
];
