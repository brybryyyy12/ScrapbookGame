import { constellation, playerTrivia } from "./newGamePages.js";

const q = (id, prompt, choices, mood = "sparkle") => ({ id, type: "question", prompt, mood, choices });
const chapter5 = { id: "ch5", number: 5, title: "What If...?", subtitle: "The Day We Meet", pages: [
  playerTrivia,
  q("ch5-travel", "If we could travel anywhere together, where would you take us?", [
    { id: "japan", label: "Japan.", reaction: "I'd love to wander somewhere new with you and let the day surprise us.", mood: "happy", points: { romance: 1, playful: 1, thoughtful: 1 } },
    { id: "switzerland", label: "Switzerland.", reaction: "A quiet view, a little fresh air, and you beside me sounds lovely.", mood: "sparkle", points: { romance: 0, playful: 0, thoughtful: 2 } },
    { id: "paris", label: "Paris.", reaction: "I'd find us a cozy spot to sit and pretend I know exactly where we're going.", mood: "wink", points: { romance: 2, playful: 1, thoughtful: 0 } },
    { id: "quiet", label: "Somewhere quiet with just the two of us.", reaction: "That might be my favorite destination. Anywhere feels special when I'm with you.", mood: "sparkle", points: { romance: 1, playful: 0, thoughtful: 2 } },
  ]),
  q("ch5-meet", "When we finally meet, what will you do first?", [
    { id: "hug", label: "Run and hug you.", reaction: "I hope I remember to put my bag down first. I'd want both arms free.", mood: "sparkle", points: { romance: 2, playful: 0, thoughtful: 1 } },
    { id: "stare", label: "Just stare at you for ten minutes.", reaction: "I can wait ten minutes. I might spend them staring back.", mood: "blank", points: { romance: 0, playful: 2, thoughtful: 1 } },
    { id: "cry", label: "Cry a little (secretly).", reaction: "I'll hold your hand and tell you I'm here. I might need a minute too.", mood: "sparkle", points: { romance: 1, playful: 0, thoughtful: 2 } },
    { id: "cool", label: "Pretend to be cool and fail.", reaction: "I'll try to look cool too. You have permission to laugh when I forget how to say hello.", mood: "teasing", points: { romance: 0, playful: 2, thoughtful: 1 } },
  ]),
  q("ch5-day", "If we had 24 hours together with no responsibilities, what would we do?", [
    { id: "explore", label: "Explore all day.", reaction: "I'd follow wherever our curiosity takes us. No rush to come back.", mood: "happy", points: { romance: 1, playful: 1, thoughtful: 2 } },
    { id: "cuddle", label: "Stay in bed and cuddle.", reaction: "A whole day close to you sounds like a very good use of time.", mood: "sparkle", points: { romance: 2, playful: 0, thoughtful: 1 } },
    { id: "food", label: "Go on a food adventure.", reaction: "We could try a little of everything and call it research.", mood: "teasing", points: { romance: 0, playful: 2, thoughtful: 2 } },
    { id: "talk", label: "Spend the entire day talking.", reaction: "I would still want a few more minutes when the day was over.", mood: "sparkle", points: { romance: 1, playful: 0, thoughtful: 2 } },
  ]),
  q("ch5-future", "If we could see ourselves five years from now, what would you hope to see?", [
    { id: "laughing", label: "Still laughing at each other's jokes.", reaction: "I hope I still know exactly how to make you laugh, even at my bad jokes.", mood: "happy", points: { romance: 1, playful: 2, thoughtful: 0 } },
    { id: "traveling", label: "Traveling together.", reaction: "I hope we keep finding new things to see, with your hand in mine.", mood: "sparkle", points: { romance: 1, playful: 1, thoughtful: 1 } },
    { id: "building", label: "Building a life together.", reaction: "I want to keep showing up for the life we make, one ordinary day at a time.", mood: "sparkle", points: { romance: 1, playful: 0, thoughtful: 2 } },
    { id: "choosing", label: "Still choosing each other every day.", reaction: "That is what I want too. Whatever the days bring, I hope we keep choosing us.", mood: "happy", points: { romance: 2, playful: 0, thoughtful: 2 } },
  ], "sparkle"),
  constellation,
  { id: "ch5-constellation-reward", type: "reward", rewardFor: "constellation", when: { gameResult: { id: "constellation", in: ["win", "skip"] } } },
  { id: "ch5-chat", type: "chat", lines: ["I was about to say goodnight.", "Then I thought of one more thing.", "I like getting a little piece of your day, even when we end up talking about nothing."] },
  { id: "ch5-chat-reward", type: "reward", rewardFor: "ch5-chat" },
  { id: "ch5-honest", type: "freetext", kicker: "One honest question", prompt: "If you could ask me one question and receive a completely honest answer, what would you ask?", mood: "neutral", submitLabel: "Send it to me ♡", skipLabel: "Skip this one", maxLength: 300, writtenReaction: "I'll keep that one safe. Ask me in person and I'll answer honestly.", skippedReaction: "That's alright, my love. You can save that question for another time." },
] };
export default chapter5;
