import { stealFries } from "./newGamePages.js";

const q = (id, prompt, choices) => ({ id, type: "question", prompt, mood: "confused", choices });
const chapter4 = { id: "ch4", number: 4, title: "Trouble in Paradise", subtitle: "A little harmless chaos", pages: [
  q("ch4-argue", "We are arguing about something silly. What happens next?", [
    { id: "you-apologize", label: "You apologize first.", reaction: "I accept your apology with great dignity. And absolutely no smugness.", mood: "cool", points: { romance: 0, playful: 2, thoughtful: 1 } },
    { id: "i-apologize", label: "I apologize first.", reaction: "I would, especially if it meant getting back to your smile sooner.", mood: "happy", points: { romance: 1, playful: 2, thoughtful: 0 } },
    { id: "both", label: "We both refuse to apologize.", reaction: "A dramatic standoff. I give it three minutes before one of us laughs.", mood: "teasing", points: { romance: 0, playful: 2, thoughtful: 1 } },
    { id: "forget", label: "We forget what we were arguing about.", reaction: "That is probably because I got distracted by you. Convenient.", mood: "blank", points: { romance: 1, playful: 2, thoughtful: 0 } },
  ]),
  q("ch4-food", "I steal your food. What do you do?", [
    { id: "steal-back", label: "Steal mine back.", reaction: "Fair. I respect a decisive counter-snack.", mood: "shocked", points: { romance: 0, playful: 2, thoughtful: 1 } },
    { id: "stare", label: "Give me a death stare.", reaction: "That look is terrifying. I will return exactly one bite.", mood: "speechless", points: { romance: 0, playful: 1, thoughtful: 1 } },
    { id: "compensation", label: "Demand compensation.", reaction: "Reasonable. I accept payment in shared dessert.", mood: "cool", points: { romance: 0, playful: 1, thoughtful: 1 } },
    { id: "love", label: "Let me have it because you love me.", reaction: "You make a compelling argument. I might even save you the last bite.", mood: "wink", points: { romance: 2, playful: 0, thoughtful: 0 } },
  ]),
  stealFries,
  q("ch4-staring", "You catch me staring at you. What do you think I'm thinking?", [
    { id: "beautiful", label: "\"She's so beautiful.\"", reaction: "I would deny staring, then fail to explain why I'm smiling.", mood: "shocked", points: { romance: 2, playful: 0, thoughtful: 0 } },
    { id: "annoy", label: "\"I want to annoy her.\"", reaction: "You know me too well. I was about to say something annoying.", mood: "teasing", points: { romance: 0, playful: 2, thoughtful: 0 } },
    { id: "hug", label: "\"I want a hug.\"", reaction: "That is exactly what I was thinking. Come here, imaginary hug incoming.", mood: "happy", points: { romance: 2, playful: 0, thoughtful: 0 } },
    { id: "lucky", label: "\"How did I get so lucky?\"", reaction: "That one is true. I think about it more than I say.", mood: "sparkle", points: { romance: 2, playful: 0, thoughtful: 1 } },
  ]),
  { id: "ch4-rps", type: "game", gameId: "rps", intro: "Best of three. I promise to be only a little smug when I win.", mood: "cool", instruction: "Choose rock, paper, or scissors. Most wins after three rounds takes the game.", config: { rounds: 3, bestOf: 3 }, roundLines: { win: "You beat me. I was absolutely letting you warm up.", loss: "I got that one. Don't let it go to my head.", tie: "A tie. I suppose neither of us can gloat yet." }, winLine: "You beat me fair and square. I owe you a prize.", loseLine: "I won this one. You still get a chance to choose my punishment.", tieLine: "We're even. You still get a chance to pick a punishment.", onWin: { coupon: "call" }, onSkip: { coupon: "call" } },
  { id: "ch4-rps-reward", type: "reward", when: { gameResult: { id: "rps", in: ["win", "skip"] } }, couponId: "call", line: "You earned a good morning call. You get to pick the day." },
  { id: "ch4-punishment", type: "challenge", when: { gameResult: { id: "rps", in: ["loss", "tie"] } }, kicker: "PUNISHMENT ACCEPTED", prompt: "Choose your punishment for losing a game against me.", mood: "teasing", pendingText: "I accept this punishment. I have a feeling you're going to enjoy it...", resultText: "Your punishment is official.", choices: [
    { id: "kisses", label: "Give me 10 kisses.", reaction: "You chose 10 kisses? I think I might start losing on purpose.", mood: "happy", points: { romance: 2, playful: 1, thoughtful: 0 } },
    { id: "paragraph", label: "Write me a cute paragraph.", reaction: "A whole paragraph? I hope you know I will be reading it more than once.", mood: "sparkle", points: { romance: 2, playful: 0, thoughtful: 1 } },
    { id: "date", label: "Let me choose our next date.", reaction: "Deal. I already have a few imaginary ideas ready.", mood: "wink", points: { romance: 1, playful: 2, thoughtful: 0 } },
    { id: "right", label: "Admit that I'm always right.", reaction: "I admire your honesty. I will try to stay humble about this.", mood: "cool", points: { romance: 0, playful: 2, thoughtful: 0 } },
  ] },
  { id: "ch4-rematch", type: "game", gameId: "rps-rematch", when: { gameResult: { id: "rps", in: ["loss", "tie"] } }, intro: "Double or nothing. I'll let you win this one. Pick your move.", mood: "wink", instruction: "One round. I promise I'll choose the move that loses to yours.", config: { rounds: 1 }, roundLines: { win: "You win. That was definitely a coincidence.", loss: "You still get your prize. I refuse to be a sore loser." }, winLine: "A win is a win. I owe you a good morning call.", onWin: { coupon: "call" }, onSkip: { coupon: "call" } },
  { id: "ch4-rematch-reward", type: "reward", when: { gameResult: { id: "rps-rematch", in: ["win", "skip"] } }, couponId: "call", line: "You earned a good morning call. You get to pick the day." },
  { id: "ch4-clingy", type: "slider", prompt: "How clingy am I? (0–100)", mood: "teasing", choices: [
    { id: "low", max: 30, reaction: "That low? I clearly haven't been sending enough little hearts.", mood: "pout", points: { playful: 1 } },
    { id: "mid", max: 69, reaction: "That sounds reasonable. I can be reasonably clingy.", mood: "happy", points: { playful: 1 } },
    { id: "high", max: 99, reaction: "I could argue with that, but I was just about to ask if you missed me.", mood: "wink", points: { playful: 1 } },
    { id: "max", max: 100, reaction: "A perfect score. I finally found something I'm excellent at.", mood: "shocked", points: { playful: 1 } },
  ] },
] };
export default chapter4;
