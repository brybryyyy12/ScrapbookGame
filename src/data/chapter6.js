const chapter6 = { id: "ch6", number: 6, title: "One Last Page", subtitle: "One last question before we connect", pages: [
  { id: "ch6-intro", type: "scenario", mood: "sparkle", lines: ["We've laughed, made choices, remembered little moments, and imagined a thousand possibilities.", "But I have one last question for you..."] },
  { id: "ch6-recap", type: "scenario", mood: "happy", variantFrom: "ch2-receive", fallback: { mood: "sparkle", lines: ["I hope you know I was listening to every answer you gave me."] }, variants: {
    letter: { mood: "sparkle", lines: ["You said you'd want a handwritten love letter.", "I hope you know I'd fill every page with all the things I love about you."] },
    visit: { mood: "happy", lines: ["You said you'd want an unexpected visit.", "I like imagining your face when I show up just to be with you."] },
    date: { mood: "wink", lines: ["You said you'd want a surprise date.", "I'll remember that. I already have a few imaginary plans for us."] },
    attention: { mood: "sparkle", lines: ["You said you'd want a whole day of undivided attention.", "I would gladly give you all of mine, one moment at a time."] },
  } },
  { id: "ch6-coupons", type: "couponBook", when: { coupons: "nonempty" }, line: "Here are the little promises you earned along the way. Keep them close." },
  { id: "ch6-seal", type: "waxSeal", title: "One last letter", hint: "Press and hold the seal, or choose Open." },
  { id: "ch6-final", type: "finalQuestion", kicker: "One last question", prompt: "If I could give you one thing, what would you choose?", mood: "sparkle", choices: [
    { id: "adventures", label: "A lifetime of adventures.", reaction: "Then let's keep finding new little adventures, wherever life takes us.", mood: "happy", points: { romance: 1, playful: 2, thoughtful: 1 } },
    { id: "laughter", label: "A lifetime of laughter.", reaction: "I will do my best to keep earning those laughs, even with my terrible jokes.", mood: "teasing", points: { romance: 0, playful: 2, thoughtful: 0 } },
    { id: "love", label: "A lifetime of love.", reaction: "That is the one thing I hope to give you in every ordinary and extraordinary day.", mood: "sparkle", points: { romance: 2, playful: 0, thoughtful: 1 } },
    { id: "all", label: "All of the above.", reaction: "Then I hope I get to give you all of it, for as long as you'll let me.", mood: "happy", points: { romance: 1, playful: 1, thoughtful: 1 } },
  ] },
  { id: "ch6-ending", type: "ending" },
] };
export default chapter6;
