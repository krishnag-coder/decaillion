/**
 * Plays every mode in a real browser against a running server.
 *   BASE_URL   default http://localhost:3000
 *   SHOTS      folder for screenshots (optional)
 * Uses installed Chrome or Edge. Writes plays to whatever database the server uses.
 */
import path from "node:path";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright-core";
import { DECA_PROMPTS } from "@/data/decaPrompts";
import { REVERSE_CONCEPTS } from "@/data/reverseConcepts";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SHOTS = process.env.SHOTS;
const problems: string[] = [];
const pages = new Map<string, Page>();

const check = (ok: boolean, what: string) => {
  if (!ok) throw new Error(`Check failed: ${what}`);
};
const answersFor = (text: string) => {
  const prompt = DECA_PROMPTS.find((entry) => entry.text === text);
  if (!prompt) throw new Error(`Unknown prompt on screen: ${text}`);
  return [...prompt.answers].sort((a, b) => a.weight - b.weight);
};

async function open(browser: Browser, name: string, options: Parameters<Browser["newContext"]>[0] = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 }, baseURL: BASE, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(12_000);
  pages.set(name, page);
  page.on("console", (m) => m.type() === "error" && problems.push(`${name}: console: ${m.text()}`));
  page.on("pageerror", (error) => problems.push(`${name}: ${error.message}`));
  return { context, page };
}
const shot = async (page: Page, name: string) => {
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name}.png`) });
};
const noSideScroll = async (page: Page, name: string) => {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(extra <= 0, `${name} scrolls sideways by ${extra}px`);
};
const promptText = async (page: Page) => (await page.getByTestId("prompt").last().innerText()).trim();

async function playRound(page: Page, answer: string) {
  await page.locator("#answer").fill(answer);
  await page.keyboard.press("Enter");
  await page.getByTestId("reveal").waitFor();
}

async function daily(browser: Browser) {
  const { context, page } = await open(browser, "daily");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await shot(page, "home");
  await page.getByRole("link", { name: /today's dive/ }).click();
  await page.getByRole("button", { name: "Start the dive" }).click();
  for (let round = 0; round < 7; round++) {
    const answers = answersFor(await promptText(page));
    if (round === 0) {
      await page.locator("#answer").fill("zzzz qqqq");
      await page.keyboard.press("Enter");
      await page.getByText(/Not on the list/).waitFor();
      await shot(page, "daily-play");
    }
    if (round === 2) {
      // Refresh mid-round: the same prompt comes back with less time.
      const before = await promptText(page);
      await page.reload();
      await page.getByRole("button", { name: "Resume the dive" }).click();
      check((await promptText(page)) === before, "refresh resumes the same prompt");
    }
    await playRound(page, round === 3 ? answers.at(-1)!.text : answers[round]!.text);
    if (round === 1) {
      await page.waitForTimeout(1300);
      await shot(page, "daily-reveal");
    }
    await page.getByRole("button", { name: round === 6 ? "See your scorecard" : "Next prompt" }).click();
    if (round < 6) await page.locator("#answer").waitFor();
  }
  await page.getByTestId("final-score").waitFor();
  const score = Number(await page.getByTestId("final-score").innerText());
  check(score >= 600, `daily score ${score}`);
  await page.getByRole("button", { name: "Copy share grid" }).click();
  await page.getByText("Copied").waitFor();
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  check(clip.includes("DECAILLION Daily Dive") && clip.includes("👑"), `share text: ${clip}`);
  await page.waitForTimeout(900);
  await shot(page, "scorecard");
  await page.locator("dialog").evaluate((el) => el.scrollTo(0, 620));
  await page.locator("figure button").nth(3).hover();
  await shot(page, "scorecard-charts");
  await page.getByRole("button", { name: "Close scorecard" }).click();
  await page.goto("/daily");
  await page.getByRole("button", { name: "See today's scorecard" }).click();
  check(Number(await page.getByTestId("final-score").innerText()) === score, "finished daily shows the same score");
  await page.goto("/profile");
  await page.getByText("One in a DECAillion").first().waitFor();
  await page.getByLabel("Display name").fill("Ana");
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByText("Saved.").waitFor();
  await shot(page, "profile");
  await page.goto("/");
  await page.getByText("Ana (you)").waitFor();
  return `score ${score}`;
}

async function blitz(browser: Browser) {
  const { page } = await open(browser, "blitz");
  await page.goto("/blitz");
  await page.getByRole("button", { name: "Deal me a prompt" }).click();
  const answers = answersFor(await promptText(page));
  const varied = answers.filter((a, i) => answers.findIndex((b) => b.family === a.family) === i).slice(0, 6);
  for (const answer of [...varied, varied[0]!]) {
    await page.locator("#blitz").fill(answer.text);
    await page.keyboard.press("Enter");
  }
  await page.getByText(/already locked/).waitFor();
  check((await page.getByTestId("ticker").locator("li").count()) === varied.length, "ticker shows every locked answer");
  await page.waitForTimeout(400);
  await shot(page, "blitz");
  await page.getByTestId("final-score").waitFor({ timeout: 55_000 });
  await shot(page, "blitz-scorecard");
  return `${varied.length} answers, score ${await page.getByTestId("final-score").innerText()}`;
}

async function reverse(browser: Browser) {
  const { page } = await open(browser, "reverse");
  await page.goto("/reverse");
  await page.getByRole("button", { name: "Start five rounds" }).click();
  for (let round = 0; round < 5; round++) {
    const answer = await promptText(page);
    const concept = REVERSE_CONCEPTS.find((entry) => entry.answer === answer)!;
    if (round === 0) {
      await page.locator("#answer").fill(`kinds of ${answer}`);
      await page.keyboard.press("Enter");
      await page.locator("#answer-note.text-ice").waitFor();
      await shot(page, "reverse");
    }
    // The hand-written category labels are what a good player would type.
    const custom = concept.facets.filter((facet) => !facet.source).sort((a, b) => a.weight - b.weight)[0];
    await playRound(page, (custom ?? concept.facets[0]!).label);
    check(await page.getByText("Judged as").isVisible(), `clue accepted for ${answer}`);
    await page.getByRole("button", { name: round === 4 ? "See your scorecard" : "Next prompt" }).click();
    if (round < 4) await page.locator("#answer").waitFor();
  }
  await page.getByTestId("final-score").waitFor();
  return `score ${await page.getByTestId("final-score").innerText()}`;
}

async function gauntlet(browser: Browser) {
  // Phone-sized, collegiate track, and one round left to time out.
  const { page } = await open(browser, "gauntlet", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  for (const route of ["/", "/party", "/study", "/profile", "/blitz"]) {
    await page.goto(route);
    await page.locator("h1").first().waitFor();
    await noSideScroll(page, route);
    if (route === "/") await shot(page, "phone-home");
  }
  await page.goto("/gauntlet");
  await page.getByText("Collegiate", { exact: true }).click();
  await page.getByText("DECA History, Bylaws & ICDC").click();
  await page.getByRole("button", { name: "Enter the gauntlet" }).click();
  for (let round = 0; round < 7; round++) {
    const answers = answersFor(await promptText(page));
    if (round === 0) {
      await page.locator("#answer").fill(answers[0]!.text);
      await page.getByTestId("reveal").waitFor({ timeout: 25_000 });
      check(await page.getByText(answers[0]!.text, { exact: true }).first().isVisible(), "text typed at time-out is submitted");
      await noSideScroll(page, "reveal");
      await shot(page, "phone-reveal");
    } else if (round === 1) {
      await page.getByRole("button", { name: "Skip" }).click();
      await page.getByText("No valid answer this round.").waitFor();
    } else await playRound(page, answers[3]!.text);
    await page.getByRole("button", { name: round === 6 ? "See your scorecard" : "Next prompt" }).click();
    if (round < 6) await page.locator("#answer").waitFor();
  }
  await page.getByTestId("final-score").waitFor();
  await page.waitForTimeout(900);
  await shot(page, "phone-scorecard");
  return `score ${await page.getByTestId("final-score").innerText()}`;
}

async function study(browser: Browser) {
  const { page } = await open(browser, "study", { reducedMotion: "reduce" });
  await page.goto("/study");
  await page.getByRole("button", { name: "Start studying" }).click();
  for (let round = 0; round < 3; round++) {
    await playRound(page, answersFor(await promptText(page))[8]!.text);
    const review = page.getByTestId("study-review");
    await review.waitFor();
    check((await review.locator("li").count()) === 10, "review shows 5 common and 5 rare");
    if (round === 0) await page.screenshot({ ...(SHOTS ? { path: path.join(SHOTS, "study.png") } : {}), fullPage: true });
    await page.getByRole("button", { name: "Next prompt" }).click();
    await page.locator("#answer").waitFor();
  }
  await page.getByRole("button", { name: "End session" }).click();
  await page.getByTestId("final-score").waitFor();
  return "3 rounds with review";
}

async function duel(browser: Browser) {
  const host = await open(browser, "duel host");
  const guest = await open(browser, "duel guest");
  await host.page.goto("/party");
  await host.page.getByLabel("Your name").fill("Ana");
  await host.page.locator("label").filter({ hasText: /^3$/ }).click();
  await host.page.getByRole("button", { name: "Create room" }).click();
  const code = (await host.page.getByTestId("room-code").innerText()).trim();
  await guest.page.goto("/party");
  await guest.page.getByLabel(/5-character code/).fill(code.toLowerCase());
  await guest.page.getByRole("button", { name: "Join", exact: true }).click();
  await guest.page.getByRole("heading", { name: `Join room ${code}` }).waitFor();
  await guest.page.getByLabel("Your name").fill("Ben");
  await guest.page.getByRole("button", { name: "Join the party" }).click();
  await host.page.getByTestId("players").getByText("Ben").waitFor();
  await shot(host.page, "lobby");
  await host.page.getByRole("button", { name: "Start the game" }).click();
  for (let round = 0; round < 3; round++) {
    const pages = [host.page, guest.page];
    await Promise.all(pages.map((page) => page.locator("#answer").waitFor()));
    const answers = answersFor(await promptText(host.page));
    check((await promptText(guest.page)) === (await promptText(host.page)), "both see the same prompt");
    for (const [seat, page] of pages.entries()) {
      // Round 1 collides on purpose.
      await page.locator("#answer").fill(answers[round === 0 ? 0 : seat]!.text);
      await page.keyboard.press("Enter");
    }
    await Promise.all(pages.map((page) => page.getByTestId("room-reveal").waitFor()));
    if (round === 0) {
      check((await guest.page.getByText(/Collision: (100 cut to 50|85 cut to 42|65 cut to 32)/).count()) === 2, "both matching answers are halved");
      await host.page.waitForTimeout(700);
      await shot(host.page, "duel-reveal");
    }
    await host.page.getByRole("button", { name: round === 2 ? "Final standings" : "Next round" }).click();
  }
  await guest.page.getByTestId("room-final").waitFor();
  await host.page.getByRole("button", { name: /Rematch/ }).click();
  await guest.page.getByText("The host starts the game.").waitFor();
  await host.page.getByRole("button", { name: "Start the game" }).click();
  for (let round = 0; round < 3; round++) {
    for (const page of [host.page, guest.page]) {
      await page.locator("#answer").waitFor();
      await page.getByRole("button", { name: "Skip" }).click();
    }
    await host.page.getByRole("button", { name: round === 2 ? "Final standings" : "Next round" }).click();
  }
  await guest.page.getByText("No glass this time.").waitFor();
  await guest.page.getByRole("button", { name: "Leave room" }).click();
  await guest.page.waitForURL("**/party");
  await host.page.getByRole("button", { name: /Rematch/ }).click();
  await host.page.getByRole("button", { name: "Waiting for 1 more" }).waitFor();
  return `room ${code}, collision, rematch and leave`;
}

async function projector(browser: Browser) {
  const screen = await open(browser, "projector", { viewport: { width: 1600, height: 900 } });
  await screen.page.goto("/party");
  await screen.page.getByText("Classroom projector").click();
  await screen.page.getByRole("button", { name: "Create room" }).click();
  const code = (await screen.page.getByTestId("room-code").innerText()).trim();
  const phones: { context: BrowserContext; page: Page }[] = [];
  for (const name of ["Cy", "Dee", "Eli"]) {
    const phone = await open(browser, name, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await phone.page.goto(`/party/${code}`);
    await phone.page.getByLabel("Your name").fill(name);
    await phone.page.getByRole("button", { name: "Join the party" }).click();
    phones.push(phone);
  }
  await screen.page.getByTestId("players").getByText("Eli").waitFor();
  await screen.page.getByRole("button", { name: "Start the game" }).click();
  await screen.page.getByTestId("prompt").waitFor();
  check((await screen.page.locator("#answer").count()) === 0, "projector has no answer box");
  const answers = answersFor(await promptText(screen.page));
  for (const [i, phone] of phones.entries()) {
    await phone.page.locator("#answer").fill(answers[i * 9]!.text);
    if (i < 2) await phone.page.keyboard.press("Enter");
  }
  await screen.page.getByText("2 of 3 locked in").waitFor();
  await shot(screen.page, "projector-play");
  await shot(phones[0]!.page, "phone-party-wait");
  await phones[2]!.page.keyboard.press("Enter");
  await screen.page.getByTestId("room-reveal").waitFor();
  return `room ${code}, 3 phones`;
}

async function passAndPlay(browser: Browser) {
  const { page } = await open(browser, "pass");
  await page.goto("/party");
  await page.getByText("Pass & Play", { exact: true }).click();
  await page.getByLabel("Player 1").fill("Fay");
  await page.getByLabel("Player 2").fill("Gus");
  await page.getByRole("button", { name: "Create room" }).click();
  await page.getByRole("button", { name: "Start the game" }).click();
  for (const [seat, name] of ["Fay", "Gus"].entries()) {
    await page.getByRole("button", { name: `I'm ${name}, go` }).click();
    await page.locator("#answer").waitFor();
    if (seat === 0) await shot(page, "pass-play");
    await page.locator("#answer").fill(answersFor(await promptText(page))[seat * 5]!.text);
    await page.keyboard.press("Enter");
  }
  await page.getByTestId("room-reveal").waitFor();
  return "2 turns";
}

async function main() {
  const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }));
  const all = { daily, blitz, reverse, gauntlet, study, duel, projector, passAndPlay };
  // ONLY=daily,duel runs a subset.
  const only = process.env.ONLY?.split(",");
  const runs = Object.fromEntries(Object.entries(all).filter(([name]) => !only || only.includes(name)));
  const results = await Promise.allSettled(Object.values(runs).map((run) => run(browser)));
  // Keep the last screen of every page when something failed.
  if (results.some((result) => result.status === "rejected")) await Promise.all([...pages].map(([name, page]) => shot(page, `fail-${name}`)));
  await browser.close();
  let failed = false;
  Object.keys(runs).forEach((name, i) => {
    const result = results[i]!;
    failed ||= result.status === "rejected";
    console.log(result.status === "fulfilled" ? `PASS ${name}: ${result.value}` : `FAIL ${name}: ${String(result.reason).split("\n").slice(0, 6).join("\n     ")}`);
  });
  if (problems.length) console.log(`Browser errors (${problems.length}):\n  ${[...new Set(problems)].slice(0, 15).join("\n  ")}`);
  process.exit(failed || problems.length ? 1 : 0);
}

void main();
