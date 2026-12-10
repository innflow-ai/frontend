# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

AGENTS.md (imported above) holds the design, CTA, CMS, and page-pattern rules. This file covers commands and architecture only; do not duplicate AGENTS.md here.

## What this repo is

`innflow-web`: the public Innflow marketing site (innflow.ai), a standalone Next.js 16 App Router app deployed on Vercel. It is operationally separate from the authenticated product app (`innflow-ai/innflow`): it imports no product code, uses no Prisma, and only links to the app through `src/config/site.ts` (`appOrigin`, `signupUrl`, `loginUrl`, `demoUrl`).

## Commands

```bash
npm install
cp .env.example .env.local   # Sanity, Resend, PostHog, analytics IDs; all have safe defaults or are optional locally
npm run dev                  # next dev --turbopack on http://localhost:3000
npm run lint                 # biome check . (Biome, not ESLint, for the app)
npm run typecheck            # tsc --noEmit
npm run test:run             # vitest run (jsdom); `npm test` for watch mode
npx vitest run src/lib/blog.test.ts            # single file
npx vitest run -t "name of test"               # single test by name
npm run build                # next build --turbopack
npm run audit:site           # post-build site audit
npm run audit:bundle         # bundle budget: initial JS/CSS gzip limits, no third-party scripts before consent
```

The README's quality gate is lint, typecheck, test:run, build, audit:site, audit:bundle. PRs only get Vercel checks; there is no GitHub Actions CI, so run these locally.

`sanity/` (Content Studio) and `scripts/` each have their own `package.json` and are installed separately.

## Architecture

- **Routing**: ~100 top-level route folders in `src/app`, mostly thin `page.tsx` files that render a page component from `src/components` with content from `src/content`. `src/app/preview/*` holds design references (notably `preview/scroll-showcase`, the homepage reference) and `src/app/component-lab` is a component sandbox.
- **Redirects**: legacy Framer/Baselane URLs are redirected in `next.config.ts` (`redirects()`, several hundred lines), documented in `docs/REDIRECT_MATRIX.md` and `docs/ROUTE_INVENTORY.md`. Check there before adding or renaming a route.
- **Proxy**: `src/proxy.ts` is the Next 16 replacement for `middleware.ts`. It handles the signed marketing-experience cookie. That layout experiment is retired and disabled in `src/config/experiments.ts`; see `docs/marketing-experience-experiment.md` before touching it, and do not re-enable v1.
- **Content layers**:
  - Static, typed copy lives in `src/content/*.ts` (home, industries, feature pages, platform, product copy/FAQs). Many have colocated `*.test.ts` files that assert copy and structure, so content edits can break tests.
  - Site-wide config lives in `src/config/*.ts` (site origins and analytics IDs, menus, footer, pricing, announcement bar).
  - CMS content (blog posts, authors, FAQs, integrations, skills, testimonials, product pages, website announcement) comes from Sanity via `src/lib/sanity.ts` (server-only client, token must never reach the client bundle). Schemas are in `sanity/schemaTypes/`. `src/app/api/revalidate/sanity` is the Sanity webhook for on-demand revalidation. Content entry rules: `sanity/TESTIMONIALS.md`, `sanity/FAQS.md`, `docs/INTEGRATIONS_CMS.md`.
- **Components**: flat `src/components` directory. `baselane-*` components are the current homepage/pricing/inner-page implementations (the name is historical); `calendly-product-*` is the older product-page pattern. Styling is Tailwind v4 plus per-component CSS modules (`*.module.css`) and `src/app/globals.css`.
- **Analytics and consent**: `src/app/layout.tsx` mounts consent-managed tags (Termly, GTM), deferred PostHog, and Vercel Analytics. GTM `GTM-KBDVHJKF` is the only container; do not also inject gtag.js. Attribution logic is in `src/lib/attribution.ts` (`docs/ANALYTICS_ATTRIBUTION.md`).
- **API routes**: `src/app/api/` has `email-capture`, `newsletter` (Resend, server-side key only), `marketing-experience`, and `revalidate`.
- **Scripts**: `scripts/*.mjs` are one-off content pipelines (Framer/Notion to Sanity migration, blog publishing, product page import) and audits. They write to Sanity or to `docs/`, so read one before running it.

## Conventions

- Path alias `@/*` maps to `src/*`.
- Tests are colocated `*.test.ts(x)` files using Vitest + Testing Library in jsdom with `https://innflow.ai` as the document URL (`vitest.config.ts`, `vitest.setup.ts`).
- Release work lands on version-named branches (for example `0.2.6`) merged into `main`.
- `docs/` holds many agent-written specs and audits. Treat the pattern docs that AGENTS.md links to as authoritative; treat dated audits and checklists as history.
