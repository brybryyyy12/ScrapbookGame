# A Little Adventure With You ♡

A private, scripted co-op visual novel for two. Play as Player 2, make choices, and cross the distance one scene at a time. The game runs in the browser with React 18 and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Build and deploy

```sh
npm run build
npm run preview
```

Upload the contents of `dist/` to a static host. The relative Vite base supports hosting the game in a subfolder. Choose a host with the access controls you want for a private gift.

## What to personalise

- In [src/data/config.js](src/data/config.js), set your nickname, her name and preferred nickname, and optionally `distanceKm`.
- Fill out `meetup.date` in `YYYY-MM-DD` format and optionally add `meetup.place`. Leave the date blank if you have yet to plan the visit.
- Edit `wishes` to set the terms, tokens per secret, and scripted responses. These are real promises from Player 1.
- Edit `lateNightChat` to personalise the Chapter 5 messages. Player 2 earns **Bedtime story call** after the chat or at the ending if the production build skips an empty or draft chat.
- Fill in all five `trivia` questions about yourself. Give each three choices and set `answer` to `0`, `1`, or `2` for the correct choice. The production game skips Trivia while any draft remains.
- Write `bonus.text` as your note for Player 2. The `bonus.heartsNeeded` setting controls when the note opens. Edit `constellationLine` to personalise the reply after she connects the heart.
- Review `coupons` and `couponRewards`. **Song dedication**, **A song, sung by me**, and **Bedtime story call** are promises to keep outside the game. Edit the credits and keep the `{player1}` and `{player2}` name tokens.
- Review the marked Chapter 1 reaction in [src/data/chapter1.js](src/data/chapter1.js).
- Add a fallback portrait at `public/boy.png` or `public/boy.jpg` and expression stickers named as in [public/expressions/README.txt](public/expressions/README.txt).
- Optional Memory Match faces go in `public/photos/`. Set their base filenames in `photos.matchPairs`. See [public/photos/README.txt](public/photos/README.txt).
- Optional audio can be enabled by setting `goodnightAudio` to a file such as `audio/goodnight.mp3` under `public/`. Playback is player-initiated.

## Stages

| Stage | Available scenes |
| --- | --- |
| 1 · The Invitation | Connecting, lobby, invite, original questions, and Connect the Signal |
| 2 · Our Little World | Catch the Popcorn, Swat the Ants, Catch the Hearts, or Pick the Path, depending on her date choice |
| 3 · Memory Lane | Three optional cards written by Player 2 and revealed in Memory Match |
| 4 · Trouble in Paradise | Steal the Fries, Rock Paper Scissors, the punishment and rematch route, and the clinginess slider |
| 5 · What If...? | Player 1 Trivia when configured, first-meetup questions, Constellation Heart, the late-night chat, and an optional question |
| 6 · One Last Page | Answer recap, coupon book, wax seal, four endings, and credits |

Continue restores the run and saved memory text in this browser. Uploaded memory photos and the optional written question last for the current session. Memory photos remain on the device. A mini-game in progress starts again from its intro after a reload.

Play again and New game clear story progress, coupons, and redemption badges and keep any wishes the player found or used. Redeem, the wish buttons, and Send results prepare messages for the player to paste into a chat. Memories and used wishes are included in results by default when present. The written question is a separate opt-in.

Winning or skipping Catch the Hearts earns the game-night coupon. Winning or skipping Rock Paper Scissors or its rematch earns the good-morning call. Winning or skipping Constellation Heart earns **Song dedication**. Finishing with the configured bonus-heart threshold earns **A song, sung by me** along with the first-date coupon that every ending awards.

Wins in Connect the Signal, her date game, Steal the Fries, Trivia, and Constellation Heart each earn one bonus heart. The coupon book shows the counter, and the ending reveals your note once she has enough hearts. Bonus hearts reset with the story.

## Checks

```sh
npm test
npm run validate
npm run balance
npm run build
```

See the [new mini-game screenshots](screenshots/new-mini-games/) and the [memory and wish walkthrough](screenshots/memories-and-wishes/). The [private handoff](HANDOFF.md) has secret locations, scene counts, and customisation details.

