# Marvel Universe Explorer

Next.js 15 + TypeScript fan encyclopedia starter.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Phase 2 additions
- Auto-rotating featured story carousel with manual controls
- Movie poster discovery row
- Character cards, series showcase, comic bookshelf and villains
- Search overlay with live local filtering (Ctrl/Cmd + K; Escape to close)
- Responsive layouts for desktop, tablet and mobile

## Artwork and data
The starter uses TMDB-hosted image paths for demonstration artwork and a small curated sample dataset. Replace or verify image paths and metadata before production. A future data phase should connect approved APIs using server-side environment variables.

This is an independent fan project and is not affiliated with or endorsed by Marvel.

## Phase 4 — Character encyclopedia
- Added `/characters` with live client-side search and filters for alignment and universe.
- Added static character profiles at `/characters/[slug]` with biographies, origin stories, powers, abilities, weaknesses, affiliations, relationships, alternate variants, notable appearances and history timelines.
- Added 26 curated character records spanning heroes, villains and antiheroes, with links to matching movie and series detail pages where those titles exist in the catalog.
- Homepage character cards and the global search index now link to individual character profiles.
- Appearance records are selected notable appearances; this starter dataset is not a complete issue-by-issue or screen-credit database. Character facts and continuity details can differ between comic, film and television versions.
