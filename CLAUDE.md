# DECAILLION

Daily DECA rarity trivia: any valid answer scores, rarer answers score more.
Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind 4, Framer Motion, Lucide, Prisma 7 + SQLite.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs `scripts/setup.mjs` (generate client, migrate, seed; skipped when nothing changed), then serves http://localhost:3000 |
| `npm run build` / `npm start` | Production build / serve |
| `npm test` | Vitest: dataset contract, validator, scoring, clue judge, daily seed |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run setup -- --force` | Re-run setup even if the stamp matches |
| `npm run e2e` | Plays every mode in a real browser against a running server (`BASE_URL`, default :3000; `ONLY=daily,duel` for a subset). Uses the server's database, so point the server at a scratch `DATABASE_URL` |

No `.env` is needed. `DATABASE_URL` overrides the default `file:./prisma/dev.db`.

## Architecture

```
src/data/        Prompt dataset (server only). prompts/<cluster>.ts → decaPrompts.ts; reverseConcepts.ts
src/lib/         Pure, framework-free logic. Safe for client and server, except validator/clueJudge/daily (server callers only)
src/server/      Database access and game rules: db, rarity, games, rooms, player, http
src/app/api/     Thin route handlers: parse with zod → call src/server → JSON
src/app/         Pages
src/components/  Client UI
```

### Rules that must hold

1. **The server is authoritative.** Clients never receive answer lists, weights or the text of an unopened prompt. Deadlines are stored in SQLite and checked on submit (with `GRACE_MS` for latency). Never import `src/data/*` from a client component.
2. **Scoring is pure.** Every number lives in `src/lib/scoring.ts`. No scoring in components or routes.
3. **Rarity is blended.** `share = (PRIOR * weight + count) / (PRIOR + plays)`. Score first, then record the play, so nobody lowers their own rarity.
4. **State changes are guarded.** Closing a round or moving a room phase uses `updateMany` with the expected old state in `where`; a count of 0 means another request won.
5. **Daily is deterministic.** `dailyPromptIds(date)` depends only on the UTC date and the dataset. Adding prompts changes future days, so do it between seasons.

### Prompt table format

`definePrompt(meta, table)` parses one answer per line, most common first inside each tier:

```
#C                                   tier header: C A R S I D (Common … One in a DECAillion)
Return on investment | ROI | Net gain divided by cost | Profit
canonical            | aliases split by ; | definition | family (blitz prompts only)
```

Weights are interpolated inside the tier's band (0.45 → 0.001). Every prompt needs 30–60 answers, each with a definition; `tests/dataset.test.ts` enforces this along with alias collisions.

### Validator order

exact → alias → optional words stripped → word order → dynamic rules → typo tolerance.
A typo match is refused when the differing word is itself a real term ("fixed cost" is not a typo of "mixed cost"), when only a negating prefix differs ("elastic" / "inelastic"), when digits differ, or when two answers tie.

## Coding standards

- TypeScript strict, no `any`. Zod at every request boundary.
- Domain errors are thrown as `GameError(status, message)`; `handle()` turns them into JSON.
- Components stay under ~300 lines; split by responsibility, not by size alone.
- Colours come from the tokens in `globals.css`. Tier colours come from `TIERS` in `scoring.ts`.
- Every animation respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus the CSS fallback). Tier and status are never shown by colour alone.
- DECA facts need a source. If a fact cannot be verified, widen the prompt instead of padding it.

## Data sources (checked December 2026)

- Events: deca.org/compete (60 high school), deca.org/collegecompete (25 collegiate)
- Conferences: deca.org/icdc, decadirect.org "Previous ICDC Competitive Event Winners" (2011–2026) and its collegiate counterpart, archived Wikipedia lists for 1990–2010, state association histories for earlier years
- Campaigns: deca.org/campaigns (2026–27)
- Performance indicators: MBA Research wording from the National Standards crosswalk

Fan-made study tool. Not affiliated with or endorsed by DECA Inc.; do not use DECA's logo.

## Milestones

- [x] M1 Foundation: config, schema, zero-setup bootstrap
- [x] M2 Dataset (80+ prompts) and validation engine, with tests
- [x] M3 Server: rarity, sessions, rooms, progression
- [x] M4 UI: design system, sound, all six modes, scorecard
- [x] M5 Verification: build, unit tests, browser run of every mode
