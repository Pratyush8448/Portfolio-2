# Portfolio: rules for every Claude session

Read this, then `docs/portfolio-spec.pdf` (Appendix A holds all site content) and `docs/HANDOFF.md`. If they differ, this file wins.

## How I work
- I copy-paste code into VS Code myself. Give me the code and the file path; keep explanations short.
- I share the project as numbered zips (1.zip, 2.zip, ...), one per phase.

## Do not hallucinate
- Never invent projects, metrics, dates, links, usernames or APIs. Write `TODO(pratyush): ...` and ask.
- Open a file, type or component before using it. Check versions in `package.json`.
- A task is done only when `npm run typecheck && npm run build` passes.

## Stack
react 19.3.1, react-router 8.5.5, framer-motion 15.0.3, vite 8.4.5, tailwindcss 4.3.5, typescript 7.1.2 (strict, no `any`). Canvas 2D for particles and the embedding map.

## Structure
- Routes: `/` `/about` `/projects` `/projects/:slug` `/code` `/skills` `/contact`
- FOUNDATION: `src/components/ui`, `src/components/layout`, `src/styles/tokens.css`, `src/types`
- Content lives in `src/data` (never hardcoded in pages), pages in `src/pages/<name>/`, prerender in `scripts/`
- `src/features/rag/` is for phase 2 only

## Ownership
- Account A: base, home, projects, project detail
- Account B: about, code, skills, contact
- Don't edit the other account's folders or FOUNDATION files; request changes in `docs/HANDOFF.md`.
- Single branch: work and commit on `main`. Pull before starting; only one account works at a time.

## Design
- Use tokens from `tokens.css` only. Dark is default; light toggle is saved, with no flash on load.
- Inter for UI, JetBrains Mono for ML details. Max width 1120px, radius 16px, 8px spacing.
- Motion: 600ms, cubic-bezier(.22,1,.36,1), fade and 16px rise. One signature animation per screen. Respect reduced motion. Mobile first.
- Page layouts: PDF sections 12 and 13.

## SEO and secrets
- Keep the same domain and hosting project, Google verification, sitemap, robots, JSON-LD and prerendering. Redirect changed paths.
- "Pratyush Pulak Nishank" stays in the title and a real h1.
- No API keys or tokens in code or git.

## End of every session
Append to `docs/HANDOFF.md`: date, account, done, files changed, next step, open questions.