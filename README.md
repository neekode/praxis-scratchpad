# praxis-sketchpad-neeks

The purpose of this repo is to experiment with the stack and design system foundations that will power projects inside *
*Praxis Laboratories**.  
Expect rough drafts, POCs, and experimental features here before they’re ported into the main monorepo (`praxis-labs/`).

## Stack

- **Next.js (App Router, TS)** — application framework
- **TailwindCSS + shadcn/ui** — styling + component primitives
- **Prisma (SQLite → Postgres)** — database ORM + migrations
- **Auth.js (NextAuth)** — authentication & sessions
- **Vercel** — hosting, preview deploys, custom domains

## Supporting tools to be integrated later:

- **Stripe** — billing
- **PostHog** — analytics
- **Sentry** — error monitoring
- **Playwright/Vitest** — testing

## Git Commit Templating

### Format:

### `<type>(<project>/<feature>): <subject> [<status>]`

### copypaste:

### `type(project/feature): subject [status]`

---

####

Types: `initial | feat | fix | perf | refactor | chore | docs | style | test | ci | revert`

####    

Project (labs -> global):
`sketch | praxis-labs | neekode | praxisbreathing | dexchase | labs-tokens | labs-library | labs-config | labs-infra`

####    

Features: `Feature Description (e.g., composer, auth, billing, ds-button)`

####    

Status: `start | progress | refine | finalize | hotfix`

---

### Examples:

`feat(praxisbreathing/composer): scaffold composer page [start]`

####

`fix(labs-library/button): correct ghost disabled state contrast [hotfix]`

####

`refactor(tokens/spacing): migrate to 4/8 scale [progress]`

####

`docs(ds/button): add usage + a11y notes [refine]`

####

`chore(infra/vercel): add monorepo project for praxis-site [finalize]`

