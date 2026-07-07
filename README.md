# Going Balls Online Astro

Standalone Astro site for `goingballs.online`, built from the reusable game-site template and rewritten for a Playgama rolling-ball game experience.

## Game Source

- Main site identity: Going Balls
- Playable iframe: Rolling Balls Sea Race on Playgama
- Reason: the exact Playgama Going Balls export was country restricted during validation, so this site uses the closest unrestricted Playgama rolling-ball match.
- Related games: real Playgama exports listed in `src/data/externalGames.ts`

## Setup

```bash
npm install
npm run dev
```

Production environment values:

```bash
SITE_URL=https://goingballs.online
PUBLIC_GTM_ID=GTM-PGWCKLDV
```

Site identity and SEO defaults live in `src/data/siteConfig.ts`, page copy lives in `src/data/pageContent.ts`, related game data lives in `src/data/externalGames.ts`, and the static playable frame is `public/game/index.html`.
