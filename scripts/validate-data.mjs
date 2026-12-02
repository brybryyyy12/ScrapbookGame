import { chapters } from "../src/data/index.js";
import * as config from "../src/data/config.js";
import { endings } from "../src/data/endingScenes.js";
import { chatText } from "../src/data/chatText.js";
import { wishLocations, wishSecrets } from "../src/data/wishSecrets.js";
import { BONUS_HEART_TOTAL, gameCatalog } from "../src/data/gameCatalog.js";
import { bonusNote } from "../src/game/bonusHearts.js";
import { playableTrivia, validTrivia } from "../src/game/games/trivia.js";

const { lateNightChat, coupons, couponRewards, wishes, trivia, bonus, ...productionConfig } = config;
const moods = new Set(["neutral", "happy", "sparkle", "wink", "cool", "teasing", "pout", "angry", "confused", "shocked", "speechless", "blank", "hurt", "cry"]);
const fail = (message) => { console.error(message); process.exitCode = 1; };
function validateText(value, path) {
  if (typeof value === "string" && /\bTODO\b/i.test(value)) fail(`placeholder would reach production at ${path}`);
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      if (key === "mood" && !moods.has(child)) fail(`invalid mood ${child} at ${path}`);
      validateText(child, `${path}.${key}`);
    }
  }
}
validateText({ chapters, coupons, endings, wishes, ...productionConfig }, "data");
validateText(chatText(false).text, "lateNightChat");
if (!validTrivia(trivia)) fail("Trivia needs five questions, three choices each, an in-range answer and two reactions");
if (playableTrivia(trivia)) validateText(trivia, "trivia");
if (!Number.isInteger(bonus.heartsNeeded) || bonus.heartsNeeded < 1 || bonus.heartsNeeded > BONUS_HEART_TOTAL ||
    typeof bonus.title !== "string" || !bonus.title.trim() || typeof bonus.text !== "string") fail("Invalid bonus note settings");
validateText(bonusNote(Array(BONUS_HEART_TOTAL), bonus, false), "bonus");
if (new Set(wishSecrets).size !== 3 || wishSecrets.length !== 3 ||
    !["wish1", "wish2", "wish3"].every((id) => wishSecrets.includes(id))) fail("expected three unique wish secret ids");
if (!Number.isSafeInteger(wishes.tokensFromSecrets) || wishes.tokensFromSecrets < 1) fail("wishes.tokensFromSecrets must be a positive integer");
for (const [key, value] of Object.entries({ terms: wishes.terms, received: wishes.lines?.received, alreadyUsed: wishes.lines?.alreadyUsed })) {
  if (typeof value !== "string" || !value.trim()) fail(`missing wish copy: ${key}`);
}

const pageIds = new Set();
const couponIds = new Set(coupons.map((coupon) => coupon.id));
for (const [source, couponId] of Object.entries(couponRewards)) if (!couponIds.has(couponId)) fail(`unknown coupon ${couponId} for reward ${source}`);
for (const source of ["constellation", "bonus-hearts", "ch5-chat"]) {
  if (!Object.hasOwn(couponRewards, source)) fail(`missing coupon mapping for ${source}`);
}
for (const chapter of chapters) {
  if (!chapter.pages.length) fail(`${chapter.id} has no pages`);
  for (const page of chapter.pages) {
    if (pageIds.has(page.id)) fail(`duplicate page id: ${page.id}`);
    pageIds.add(page.id);
    if (page.variantFrom && !chapters.some((other) => other.pages.some((candidate) => candidate.id === page.variantFrom))) fail(`missing variantFrom ${page.variantFrom} on ${page.id}`);
    const choices = [...(page.choices ?? []), ...(page.challengeChoices ?? []), ...Object.values(page.variants ?? {}).flatMap((variant) => variant.challengeChoices ?? [])];
    const ids = new Set();
    for (const choice of choices) {
      if (ids.has(choice.id)) fail(`duplicate choice id ${choice.id} on ${page.id}`);
      ids.add(choice.id);
      if (!choice.reaction || !choice.points) fail(`choice ${choice.id} on ${page.id} lacks reaction or points`);
      if (Object.values(choice.points ?? {}).some((points) => !Number.isInteger(points) || points < 0 || points > 2)) fail(`choice ${choice.id} on ${page.id} awards points outside 0–2`);
    }
    if (page.type === "memoryCard") {
      for (const field of ["prompt", "kept", "skipped"]) {
        if (typeof page[field] !== "string" || !page[field].trim()) fail(`missing memory card ${field} on ${page.id}`);
      }
    }
    if (page.type === "game") {
      if (!Object.hasOwn(gameCatalog, page.gameId)) fail(`unknown game id ${page.gameId} on ${page.id}`);
      for (const couponId of [page.onWin?.coupon, page.onSkip?.coupon].filter(Boolean)) if (!couponIds.has(couponId)) fail(`unknown coupon ${couponId} on ${page.id}`);
      if (!page.winLine && !page.loseLine) fail(`game ${page.id} needs a result line`);
    }
    if (page.type === "reward") {
      if (page.couponId && !couponIds.has(page.couponId)) fail(`unknown coupon ${page.couponId} on ${page.id}`);
      if (page.rewardFor && !Object.hasOwn(couponRewards, page.rewardFor)) fail(`missing coupon mapping for ${page.rewardFor} on ${page.id}`);
    }
  }
}
for (const location of Object.keys(wishLocations)) {
  if (location !== "lobby" && !pageIds.has(location)) fail(`unknown wish location ${location}`);
}
if (!process.exitCode) console.log(`Validated ${chapters.length} chapters and ${pageIds.size} pages.`);
