# Handoff (last updated 2026-12-24)

## Project
- Repo: https://github.com/Pratyush8448/Portfolio-2 (branch `main`)
- I copy-paste code into VS Code. Keep explanations short.

## Done
- Base: setup, tokens, dark default + light toggle, types, data, routes, prerender, sitemap
- Home: particle name with loss bar, dot portrait, location tag, dot grid, stats strip,
  skills ribbon, featured cards, contact section (3s intro)
- Projects: map + list with glow cards; detail pages with overview (`src/data/descriptions.ts`)
- Code: LeetCode (`pratyush_00`), lifetime GitHub commits, two heatmaps, daily Action
- Skills: category rows, chips and related-project panel
- About: timeline curve, glow certificate cards. Contact: command card
- Layout: floating nav, animated mobile menu, footer, animated page headings

## To check
- Last changes pushed, and `npm run typecheck && npm run build` passes
- `.github/workflows/stats.yml` is in the repo, `STATS_TOKEN` secret added, Action run once
- Vercel preview on phone and laptop, both themes

## Next (see ROADMAP.md)
1. Responsive check on all screen sizes
2. Phone project map redesign (current numbered version not liked)
3. More project detail: problem, measured results, screenshots
4. Contact page and name animation polish
5. SEO check, then move to the old domain
- Optional: sound toggle, off by default

## Needed from me
Project problems and results, certificate images, LinkedIn URL, live URL, updated resume,
old site's paths for redirects

## Session 2026-12-24
Account: TODO(pratyush): A or B (changes touched both, plus FOUNDATION)

### Done (typecheck and build passed in Claude's copy)
- Skills: 0.2s hover delay, click to pin, exit animation removed, friendly text for skills with no project
- Theme: circular burst transition and sun/moon icon (FOUNDATION)
- About: scroll-lit intro, scroll-drawn timeline, certificate rows (replaces cards and training curve)
- Contact: large wave email with click to copy, GitHub / LinkedIn / Resume rows (replaces command card)
- Project detail: longer overview and highlights
- Projects: "Currently working on" box after the list (below the graph on laptops)

### Files changed
- src/pages/skills/Skills.tsx
- src/components/ui/ThemeToggle.tsx, src/styles/tokens.css
- src/pages/about/About.tsx, ScrollText.tsx (new), Timeline.tsx (new); delete TrainingCurve.tsx
- src/pages/contact/Contact.tsx, WaveEmail.tsx (new)
- src/data/descriptions.ts (shape is now {overview, highlights}), src/data/current.ts (new)
- src/pages/project-detail/ProjectDetail.tsx
- src/pages/projects/Projects.tsx, CurrentlyBuilding.tsx (new)

### Next step
- Paste, run `npm run typecheck && npm run build`, push, check the preview on phone and laptop
- Plan the AI/ML features (ROADMAP.md)

### Open questions
- Remove resume PDFs from the public Production_Placement_Portal repo and its history
- Devops_Project has no Terraform/Terratest files; push them if you have them
- Devops_Task-02 workflow has no tfsec step, but the site mentions tfsec
- portfolio-site repo needs a login: fix or hide its "View code" link
- Placement portal: PostgreSQL (README) or SQLite (site)?
- Data Analyst Agent: check generated code cannot read API keys
- Confirm LinkedIn URL
- JS bundle is just over 500 kB: lazy-load pages
- Unused portrait1.png and portrait5.png in public/; compress portrait.png