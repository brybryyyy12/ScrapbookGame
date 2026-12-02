import { dateGames } from "./newGamePages.js";

const q = (id, prompt, mood, choices) => ({ id, type: "question", prompt, mood, choices });
const chapter2 = {
  id: "ch2", number: 2, title: "Our Little World", subtitle: "An imaginary date",
  pages: [
    q("ch2-day", "If we could spend an entire day together, what would you choose?", "sparkle", [
      { id: "movie", label: "A cozy movie date.", reaction: "I'd build the blanket fort, then pretend not to notice you stealing the blanket. If you fall asleep at the best part, I'll call it a happy ending.", mood: "happy", points: { romance: 2, playful: 0, thoughtful: 1 } },
      { id: "picnic", label: "A romantic picnic.", reaction: "I'd pack sandwiches, knowing full well most of mine would become yours. Then we'd lie in the grass and let the afternoon take its time.", mood: "sparkle", points: { romance: 1, playful: 0, thoughtful: 2 } },
      { id: "gaming", label: "Gaming together.", reaction: "A bold choice. I'm already preparing to win graciously. Probably.", mood: "cool", points: { romance: 0, playful: 2, thoughtful: 1 } },
      { id: "explore", label: "Exploring somewhere new.", reaction: "We'd take a wrong turn, hold hands, and possibly get lost on purpose. That sounds like a pretty good day to me.", mood: "wink", points: { romance: 1, playful: 2, thoughtful: 1 } },
    ]),
    { id: "ch2-date", type: "scenario", variantFrom: "ch2-day", fallback: { mood: "sparkle", lines: ["I keep imagining little days like that with you.", "Here's one more question for us..."] }, variants: {
      movie: { mood: "happy", lines: ["I build us a blanket fort, and you steal the blanket.", "I pretend to be annoyed, then you fall asleep at the best part.", "I let the credits roll. What would you do if I sat right beside you?"] },
      picnic: { mood: "sparkle", lines: ["I pack a wobbly basket, though most of the sandwiches are apparently yours.", "We stretch out in the grass and watch the clouds drift by.", "I could stay there all afternoon. What would you do first if I were beside you?"] },
      gaming: { mood: "teasing", lines: ["In our imaginary gaming tournament, I am absolutely the better player.", "I made a tiny challenge for you. Let's see if I was right."] },
      explore: { mood: "wink", lines: ["We take a wrong turn, then another, and neither of us minds.", "I reach for your hand and suggest we get lost on purpose.", "Now, imagine I'm sitting right beside you..."] },
    } },
    { id: "ch2-catch-hearts", type: "game", gameId: "catch-hearts", when: { answer: { id: "ch2-day", equals: "gaming" } }, intro: "I might be better at games, but I bet you can catch these hearts.", mood: "teasing", instruction: "Move your basket under the falling hearts. Use your pointer or the arrow keys.", missLine: "Hey, that one was for you.", config: { seconds: 20, target: 12, retryTarget: 8, spawnEveryMs: 620, fallSpeed: 12 }, winLine: "You caught them all. I knew you had it in you.", loseLine: "Okay, okay. I think I can make this easier for you.", onWin: { coupon: "gamenight" }, onSkip: { coupon: "gamenight" } },
    { id: "ch2-catch-reward", type: "reward", when: { gameResult: { id: "catch-hearts", in: ["win", "skip"] } }, couponId: "gamenight", line: "You get to pick our next game night. I'm keeping my promise." },
    ...dateGames,
    q("ch2-beside", "Imagine I'm sitting right beside you. What would you do first?", "pout", [
      { id: "hug", label: "Hug me tightly.", reaction: "I'd hold on a little longer than necessary. I missed you, even in this imaginary scene.", mood: "sparkle", points: { romance: 2, playful: 0, thoughtful: 1 } },
      { id: "kiss", label: "Steal a kiss.", reaction: "I'd act surprised, but I don't think I'd be very convincing.", mood: "shocked", points: { romance: 1, playful: 1, thoughtful: 1 } },
      { id: "tease", label: "Tease me until I get annoyed.", reaction: "I'd put on my most offended face. You'd know I was enjoying it.", mood: "teasing", points: { romance: 0, playful: 1, thoughtful: 1 } },
      { id: "closer", label: "Pretend you don't care, then get closer.", reaction: "I knew it. Your quiet little act never fools me.", mood: "wink", points: { romance: 1, playful: 2, thoughtful: 0 } },
    ]),
    q("ch2-receive", "What would you rather receive from me?", "neutral", [
      { id: "letter", label: "A handwritten love letter.", reaction: "I'd put every nervous thought on paper and hope you could feel how much I mean it.", mood: "sparkle", points: { romance: 2, playful: 0, thoughtful: 1 } },
      { id: "visit", label: "An unexpected visit.", reaction: "I'd love seeing your face when I show up just to spend time with you.", mood: "happy", points: { romance: 2, playful: 0, thoughtful: 1 } },
      { id: "date", label: "A surprise date.", reaction: "Then I'd plan something lovely and try not to give away the surprise.", mood: "wink", points: { romance: 1, playful: 1, thoughtful: 2 } },
      { id: "attention", label: "A whole day of undivided attention.", reaction: "That sounds perfect. Just us, listening and being there for each other.", mood: "sparkle", points: { romance: 0, playful: 0, thoughtful: 2 } },
    ]),
  ],
};
export default chapter2;
