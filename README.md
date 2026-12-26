# Home Services Web Makeover Studio — Emeka Okoli

Single-repo, multi-preview Next.js + Tailwind CSS engine powering **Emeka Okoli's** US Home Services website makeover studio (`/` studio site + `/preview/[slug]` live client previews).

## Quick Commands

```powershell
npm run dev                         # Local dev server (http://localhost:3000)
npm run typecheck                   # TypeScript verification
npm run build                       # Production build & static route generation
npm run export-client -- <slug>     # Export a paying client to exports/<slug>
```

## Key Folders

* `src/app/page.tsx` — Your 1-page studio site (`/`)
* `src/app/preview/[slug]/page.tsx` — Dynamic static preview route for every prospect
* `src/data/prospects/` — One TypeScript config file per demo or client preview
* `public/previews/` — Custom hero photography per prospect
* `ops/agents/TEAM_ROSTER.md` — Your 6-Agent Reference-to-Polish AI Team briefs
* `ops/PLAYBOOK.md` — Permission-First async outreach, objection scripts, & First-Yes launch checklist
* `ops/prospects.csv` — Prospect & outreach CRM tracker
