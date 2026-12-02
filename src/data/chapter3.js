const q = (id, prompt, choices) => ({ id, type: "question", prompt, mood: "sparkle", choices });
const make = (id, label, reaction, mood, points) => ({ id, label, reaction, mood, points });
const chapter3 = { id: "ch3", number: 3, title: "Memory Lane", subtitle: "Across the Distance", pages: [
  q("ch3-relive", "If you could replay one moment of ours, which would it be?", [
    make("first-conversation", "Our first real conversation.", "I'd listen all over again. I like thinking about how much there was still to learn about you.", "sparkle", { romance: 1, playful: 0, thoughtful: 2 }),
    make("funniest", "One of our funniest calls or chats.", "I'd probably laugh at the exact same part. You've ruined my ability to be serious around you.", "happy", { romance: 0, playful: 2, thoughtful: 0 }),
    make("special", "A moment when I made you feel special.", "I hope I get to make you feel that way many more times.", "sparkle", { romance: 2, playful: 0, thoughtful: 1 }),
    make("longer", "A call we wished never ended.", "I'd let us have another five minutes. And then another five after that.", "happy", { romance: 1, playful: 0, thoughtful: 2 }),
  ]),
  { id: "ch3-memory1", type: "memoryCard", showEnvelope: true,
    envelopeMessage: "You found my little note. Keep it for the end ♡",
    intro: "Now it's your turn to fill the pages.",
    prompt: "Tell me about that moment. What do you remember?",
    kept: "Saved. I'm keeping that one safe.",
    skipped: "That's okay. Some memories you keep to yourself.",
  },
  q("ch3-little-thing", "Which little thing about me do you secretly love?", [
    make("talking", "My way of talking.", "Now I'm going to overthink how I say hello next time.", "happy", { romance: 1, playful: 1, thoughtful: 0 }),
    make("affection", "My affection.", "Then I will keep finding little ways to remind you how much you mean to me.", "sparkle", { romance: 2, playful: 0, thoughtful: 1 }),
    make("silly", "My silly behavior.", "Good, because I have plenty of silly things left to say.", "teasing", { romance: 0, playful: 2, thoughtful: 1 }),
    make("treat", "The way I treat you.", "I want you to feel cared for, even when I cannot be right beside you.", "sparkle", { romance: 1, playful: 0, thoughtful: 2 }),
  ]),
  { id: "ch3-memory2", type: "memoryCard",
    prompt: "What is it about that little thing that you love?",
    kept: "That's going on my favorite wall.",
    skipped: "We can leave a little space on this page.",
  },
  q("ch3-habit", "What do you think is our most recognizable habit?", [
    make("teasing", "Teasing each other.", "Surely you mean the very serious art of making you laugh.", "teasing", { romance: 0, playful: 2, thoughtful: 1 }),
    make("sweet", "Saying sweet things.", "I still get a little shy saying them. I hope you can tell I mean them.", "sparkle", { romance: 2, playful: 0, thoughtful: 1 }),
    make("random", "Random conversations.", "I love when we start with nothing to say and end up talking about everything.", "happy", { romance: 0, playful: 1, thoughtful: 1 }),
    make("missing", "Missing each other.", "I do miss you. Getting to hear from you makes that part a little easier.", "sparkle", { romance: 1, playful: 0, thoughtful: 2 }),
  ]),
  { id: "ch3-memory3", type: "memoryCard",
    prompt: "Give me an example of that habit. What's a time we did it?",
    kept: "We've saved another one for your wall ♡",
    skipped: "Of course. Let's keep going.",
  },
  { id: "ch3-memory-match", type: "game", gameId: "memory-match", intro: "Find the matching pairs, and your memories can come out to play.", mood: "happy", instruction: "Turn over two cards at a time and find all six pairs.", config: { pairs: 6 }, winLine: "You found every pair. We make a pretty good team.", skipLine: "Let's keep going. I had fun playing with you." },
  { id: "ch3-memory-reward", type: "reward", when: { gameResult: { id: "memory-match", in: ["win", "skip"] } }, line: "I liked taking a little trip down Memory Lane with you." },
] };
export default chapter3;
