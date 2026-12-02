# Private handoff

## Personal content

| Location | What to fill in |
| --- | --- |
| [src/data/config.js:2](src/data/config.js#L2) | Confirm Bry as Player 1 and set the portrait filename if desired. |
| [src/data/config.js:8](src/data/config.js#L8) | Set her real or preferred name and the nickname used as the lobby default. |
| [src/data/config.js:10](src/data/config.js#L10) | Set an optional real distance, meetup date and place, and goodnight audio filename. |
| [src/data/config.js](src/data/config.js) | Personalise `lateNightChat` if desired. Player 2 writes the three memory cards. |
| [src/data/config.js](src/data/config.js) | Review the wish terms, credits, coupon promises, and optional photo filenames in their named settings. |
| [src/data/chapter1.js:65](src/data/chapter1.js#L65) | The original “Chaotic” reaction is preserved and marked for an optional rewrite in your own voice. |

The production build skips the chat if `lateNightChat` is blank or still a draft. Development shows the fallback chat and the editing prompt. A blank distance and date keep the HUD percentage-only and the meetup card unannounced.

## Secret ending

The little envelope appears beside the first memory card, `ch3-memory1`. Opening it sets `flags.foundEnvelope`. The secret ending requires that flag, “Still choosing each other every day.” in Stage 5, and “All of the above.” in Stage 6. These three conditions take precedence over scores. The secret ending reveals 晚安乖乖 ♡ after the quote.

## Wish secrets

| ID | Private location |
| --- | --- |
| `wish1` | Tiny heart in the upper-right corner of Player 1's lobby slot |
| `wish2` | Tiny crumb above the Stage 4 “I steal your food” question |
| `wish3` | Faint star above the Stage 5 “When we finally meet” question |

Each spot grants one token by default. The three wish secrets are independent of the Chapter 3 envelope, scores, and coupon rewards. Opening the coupon book shows the wish inventory and used wishes. The same section appears below each ending.

Found secrets and used wishes live under `little-adventure-wishes-v1` in localStorage. They survive Play again and New game. With blocked storage, they stay available for the current session. To clear wishes during testing, open the game with `?dev=1&resetWishes=1`. The app shows a notice, removes the reset parameter, and preserves story progress.

Player 1 receives a wish only when Player 2 pastes and sends the copied text herself. The game tracks token use. Player 1 decides when to grant the wish.

## Coupons

| Earned through | Coupon |
| --- | --- |
| Catch the Hearts, including Skip | You choose our next game night |
| Rock Paper Scissors or its rematch, including Skip | One “good morning” call, any day |
| Constellation Heart, including Skip | Song dedication |
| Completing the Chapter 5 late-night chat, or reaching the ending if the build skips chat | Bedtime story call |
| Finishing with at least `bonus.heartsNeeded` bonus hearts | A song, sung by me |
| Reaching any ending | Our first date in person |

The Chapter 6 coupon scene shows what she has earned so far. The singing coupon appears in the ending’s coupon book once she qualifies. The hidden Chapter 3 envelope opens the path to the secret ending.

Song dedication, A song, sung by me, and Bedtime story call are real promises from Player 1 to keep outside the game. Redeem marks the card and prepares a message. Player 1 receives it when she pastes and sends it herself. Saved runs keep their earned coupons and redemption badges until New game or Play again.

## Mini-games and bonus hearts

| Stage | Placement and games |
| --- | --- |
| 1 | **Connect the Signal** follows the “Are you ready?” reaction. It chooses one of three authored pipe layouts and starts it scrambled. |
| 2 | The date scenario leads to **Catch the Popcorn** for movie, **Swat the Ants** for picnic, **Catch the Hearts** for gaming, or **Pick the Path** for exploring. Catch the Hearts keeps its game-night coupon. |
| 3 | **Memory Match** follows the three Memory Cards. |
| 4 | **Steal the Fries** follows the “I steal your food” reaction. **Rock Paper Scissors** and the possible rematch follow the next question. |
| 5 | **Player 1 Trivia** opens the chapter when configured. **Constellation Heart** follows the five-years question and precedes the late-night chat. |

Each eligible win earns one heart per run. There are up to five across the signal puzzle, one date game, fries, Trivia, and the constellation. The coupon book and copied results show the counter. Skipping gives zero hearts. Bonus wins leave the relationship scores as they were. New game and Play again clear earned hearts. Continuing an older run remembers its original scene and counts a prior Catch the Hearts win.

In [config.js](src/data/config.js), replace the five `trivia` questions and their choices, and set each zero-based correct answer index. Write the private `bonus.text` note and check `bonus.heartsNeeded`, which defaults to four. `constellationLine` already has a complete line you can personalise. Production skips Trivia and hides the bonus note while those drafts are in place. Four hearts are available while Trivia is skipped. Development shows an editing prompt.

### Scene counts by route

Counts include the ending scene. The opening lobby, chapter cards, and credits sit outside the numbered scenes.

| Date route | RPS win or skip | RPS loss or tie with rematch |
| --- | ---: | ---: |
| Movie, picnic, or exploring | 40 | 42 |
| Gaming | 41 | 43 |

Configured Trivia adds one scene to each route. A production build that skips the late-night chat also skips its reward scene, reducing each route by two scenes. The timed date games use a 20-second clock, Fries uses 10 seconds per attempt, and the untimed games offer a skip after 45 seconds. Actual playtime depends on reading, retries, and writing memories.

## Implementation and verification

- The opening letter and Chapter 1 wording and scores are preserved. The rest of the run uses the new window, invitation, stage transitions, and credits.
- Stage 3 keeps its three questions and scene IDs. Player 2 can write or skip each card. Saved cards appear in order in Memory Match and at the ending. The first two written cards each add one thoughtful point.
- There are 48 registered scenes. The HUD starts with the scenes available in the build and narrows the total as the player chooses a route. The final scene reaches 0%.
- Refresh restores saved memory text and story progress. Photos are resized to at most 800 pixels on the long edge and kept in memory. Drafts and the Stage 5 written question are also session-only.
- The 10,000-run simulation with mixed memory writing and skipping returned romantic 26.86%, trouble 22.35%, and safe 50.79%. Score-maximizing runs reached each ending in both Rock Paper Scissors routes, with and without written memories.
- All 42 unit tests, data validation, and the production build pass. Coupon tests cover earning, redemption, clipboard text, older saves, and resets. Comparing wins and skips across bonus games gave identical relationship scores and endings. [Base-game screenshots](screenshots/) include the original four ending and countdown checks.
- Headless Chrome checked all seven new games with keyboard input at 1280×800 and touch input at 390×844. The [new mini-game screenshots](screenshots/new-mini-games/) include wins, the Fries retry, the Hearts counter, and the ending note. Trivia and the note used temporary sample content for the authored-content checks.
- Headless Chrome covered the updated flow at 1280×800 and 390×844. All three wish secrets were found using Tab and Space on desktop and touch on mobile. The browser checks also covered reset, replay, refresh, blocked storage, photo resizing, clipboard fallback, and focused forms at 360×640. See the [walkthrough screenshots](screenshots/memories-and-wishes/).
- The workspace contains no Git repository, so no step commits were created. The files and build output are available locally.

