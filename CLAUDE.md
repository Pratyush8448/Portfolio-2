# Portfolio: rules for every Claude session

Read this first, then `docs/portfolio-spec.pdf` (Appendix A holds all site content) and `docs/HANDOFF.md`. The PDF spec gives the reasoning; if they differ, this file wins.

## Do not hallucinate
- Never invent projects, metrics, dates, links, usernames or package APIs. Use `TODO(pratyush): ...` and ask.
- Before using a file, type or component, open it. Don't assume it exists.
- Check installed versions in `package.json` before writing library code.
- Run `npm run typecheck && npm run build` before saying a task is done.

## Stack
React, TypeScript (strict, no `any`), Vite, Tailwind CSS, Framer Motion, React Router. Canvas 2D for particles and the embedding map.
After setup, Account A records exact versions here: TODO

## Routes
`/` `/about` `/projects` `/projects/:slug` `/code` `/skills` `/contact`

## Structure
    src/components/ui/      shared primitives (FOUNDATION)
    src/components/layout/  nav, footer, transitions (FOUNDATION)
    src/styles/tokens.css   colors, type (FOUNDATION)
    src/types/index.ts      shared types (FOUNDATION)
    src/data/*.ts           all content, never hardcoded in pages
    src/pages/<name>/       one folder per page, owns its local components
    src/features/rag/       phase 2 only

## Ownership
- Base (Account A, before any split): config, ui, layout, styles, types, data, router, empty pages.
- Account A: home, projects, project detail.
- Account B: about, code, skills, contact.
- Don't edit the other account's folders or FOUNDATION files. Put requests in `docs/HANDOFF.md`.
- One branch per page (`page/<name>`). Pull `main` before starting; merge one page at a time.

## End of every session
Append to `docs/HANDOFF.md`: date, account, done, files changed, next step, open questions.

## Design
| token | dark | light |
|---|---|---|
| bg | #1C1C1E | #F5F1EA |
| surface | #262628 | #ECE6DC |
| text | #F5F1EA | #1C1C1E |
| muted | #A8A29A | #5F5A52 |
| brown | #C49A75 | #7A4E30 |
| accent | #F08A3C | #A8480F |

- Use tokens only. Charcoal (dark) is the default, with a saved light toggle and no flash on load.
- Fonts: Inter (UI), JetBrains Mono (ML details).
- One signature animation per screen. Respect `prefers-reduced-motion`. Mobile first.

- Hairline #3A3A3C (dark), radius 16px, 8px spacing scale, max width 1120px.
- Motion: 600ms, cubic-bezier(.22,1,.36,1), fade and 16px rise.
- Page layouts: PDF sections 12 and 13.

## SEO (the current URL must keep ranking)
- Same domain and hosting project. Keep Search Console verification, sitemap, robots, JSON-LD.
- Full name "Pratyush Pulak Nishank" in the title and a real HTML h1.
- Prerender routes; redirect any old paths that change.

## Secrets
No API keys or tokens in client code or git.


# Portfolio: rules for every Claude session

Read this, then `docs/portfolio-spec.pdf` (Appendix A holds all site content) and `docs/HANDOFF.md`. If they differ, this file wins.

## How I work
- I copy-paste code into VS Code myself. Give me the code and the file path; keep explanations short.
- I share the project as numbered zips (1.zip, 2.zip, ...), one per phase.

## Do not hallucinate
- Never invent projects, metrics, dates, links, usernames or APIs. Write `TODO(pratyush): ...` and ask.
- Open a file or type before using it. Check versions in `package.json`.
- A task is done only when `npm run typecheck && npm run build` passes.

## Stack
react 19.3.1, react-router 8.5.5, framer-motion 15.0.3, vite 8.4.5, tailwindcss 4.3.5, typescript 7.1.2 (strict, no `any`). Canvas 2D for particles and the embedding map.

## Structure
- Routes: `/` `/about` `/projects` `/projects/:slug` `/code` `/skills` `/contact`
- FOUNDATION: `src/components/ui`, `src/components/layout`, `src/styles/tokens.css`, `src/types`
- Content lives in `src/data`, pages in `src/pages/<name>/`, prerender in `scripts/`

## Ownership
- Account A: base, home, projects, project detail
- Account B: about, code, skills, contact
- Don't edit the other account's folders or FOUNDATION files; request changes in `docs/HANDOFF.md`.
- One branch per page (`page/<name>`), merged one at a time.

## Design
- Use tokens from `tokens.css` only. Dark is default; light toggle is saved.
- Inter for UI, JetBrains Mono for ML details. Max width 1120px, radius 16px, 8px spacing.
- Motion: 600ms, cubic-bezier(.22,1,.36,1), fade and 16px rise. One signature animation per screen. Respect reduced motion. Mobile first.
- Page layouts: PDF sections 12 and 13.

## SEO and secrets
- Keep the same domain, Google verification, sitemap, robots, JSON-LD and prerendering.
- "Pratyush Pulak Nishank" stays in the title and a real h1.
- No API keys or tokens in code or git.

## End of every session
Append to `docs/HANDOFF.md`: date, account, done, files changed, next step, open questions.