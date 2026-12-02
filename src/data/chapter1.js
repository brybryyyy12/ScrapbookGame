import { connectSignal } from "./newGamePages.js";

// Chapter 1 — The Invitation
// Every page is plain data. To edit wording or scoring, change it here only.
// `points` awards to the hidden scores: romance / playful / thoughtful.
// Placeholder reactions are marked with TODO so you can rewrite them in your own voice.

const chapter1 = {
  id: "ch1",
  number: 1,
  title: "The Invitation",
  subtitle: "Opening mystery",
  pages: [
    {
      id: "ch1-letter",
      type: "letter",
      greeting: "Dear you,",
      body: "I have something prepared for you. But before you begin, I need to know something... Are you ready for a little adventure?",
      // The greeting is personalized from her.name in config.js.
      closing: "— me ♡",
    },
    {
      id: "ch1-ready",
      type: "question",
      kicker: "One little question...",
      prompt: "Are you ready?",
      mood: "wink",
      hint: "Choose carefully, my love ♡",
      choices: [
        {
          id: "go",
          label: "Let's go!",
          reaction: "That's my girl! I knew you wouldn't resist.",
          mood: "happy",
          points: { romance: 1, playful: 1, thoughtful: 1 },
        },
        {
          id: "catch",
          label: "What's the catch?",
          reaction: "Caught me. There might be a few embarrassing questions.",
          mood: "teasing",
          points: { romance: 0, playful: 1, thoughtful: 1 },
        },
        {
          id: "food",
          label: "Is there food?",
          reaction: "I should have expected that answer.",
          mood: "speechless",
          points: { romance: 0, playful: 1, thoughtful: 1 },
        },
      ],
    },
    connectSignal,
    {
      id: "ch1-describe",
      type: "question",
      kicker: "Be honest...",
      prompt: "How would you describe us?",
      mood: "confused",
      hint: "There are no wrong answers. (There are, but I'll be nice.)",
      choices: [
        {
          id: "chaotic",
          label: "Chaotic",
          // TODO: rewrite in your own voice
          reaction: "Chaotic... yeah, that sounds about right. I wouldn't change a thing.",
          mood: "happy",
          points: { romance: 0, playful: 2, thoughtful: 0 },
        },
        {
          id: "sweet",
          label: "Sweet",
          reaction: "Sweet? Okay, now you're making me blush over here.",
          mood: "sparkle",
          points: { romance: 2, playful: 0, thoughtful: 1 },
        },
        {
          id: "unpredictable",
          label: "Unpredictable",
          reaction: "Unpredictable. Good. Boring was never on the menu.",
          mood: "cool",
          points: { romance: 0, playful: 1, thoughtful: 1 },
        },
        {
          id: "everything",
          label: "A little bit of everything",
          reaction: "A little bit of everything. That's the best answer, and you know it.",
          mood: "wink",
          points: { romance: 1, playful: 1, thoughtful: 1 },
        },
      ],
    },
    {
      id: "ch1-clingy",
      type: "question",
      kicker: "Now, be careful with this one...",
      prompt: "Who do you think is more clingy?",
      mood: "pout",
      hint: "Your answer will be used against you. Lovingly.",
      choices: [
        {
          id: "you",
          label: "You",
          reaction: "Me?! ...Okay, fine. Maybe a little. But only because you're worth it.",
          mood: "shocked",
          points: { romance: 1, playful: 1, thoughtful: 0 },
        },
        {
          id: "me",
          label: "Me",
          reaction: "Brave of you to admit it. I'm keeping this one for evidence.",
          mood: "teasing",
          points: { romance: 1, playful: 1, thoughtful: 0 },
        },
        {
          id: "both",
          label: "Both of us",
          reaction: "Both of us. Hopeless, the two of us. I wouldn't have it any other way.",
          mood: "sparkle",
          points: { romance: 2, playful: 0, thoughtful: 1 },
        },
      ],
    },
  ],
};

export default chapter1;
