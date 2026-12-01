# Emberwake · Echoes of Veyr

A dark-fantasy browser mystery about restoring the past and deciding what deserves to survive. An authored extension of **Tria Prima by winchxyz**, under the MIT license.

**[Play Emberwake](https://raghav453.github.io/emberwake/)** · **[Portfolio case study](docs/PORTFOLIO-CASE-STUDY.md)** · **[Credits](CREDITS.md)**

[Gameplay trailer](https://github.com/raghav453/emberwake/releases/download/v1.0.0/emberwake-gameplay.mp4) · [Source package](https://github.com/raghav453/emberwake/releases/download/v1.0.1/emberwake-source.zip)

![The Silent Archive](media/archive-cover.jpg)

## The remembered isle · 1.0.1

Enter directly, with no account. Recover Eira’s lens at the Silent Archive, recall its celestial configuration, and choose the memory that returns. At the Drowned Scriptorium, bind missing bridges into walkable stone and recover the keeper’s ledger. Reconstruct the Beacon Heart’s final night in an order shaped by your earlier choice. Keep an amber watch, or return the memories in a new dawn.

The campaign has three authored locations, physical restoration puzzles, two earlier decisions, two persistent endings, local saves, sanctuaries and memory passages. Alchemy and the surrounding island remain available for exploration. A renewing Ember reservoir and sanctuary recall keep experimentation recoverable.

## Play locally

Use a modern desktop WebGL 2 browser, keyboard and mouse. The release is already built; no account or API key is needed. With Node.js installed, run:

```sh
node tools/dev-server.mjs 8930
```

Open http://localhost:8930/ and keep the server running. A static host needs index.html, dist/, assets/, media/, LICENSE and CREDITS.md. Paths are relative and work under a portfolio subdirectory.

Progress is saved in this browser. Clearing site data clears the save. Cloud saves and touch controls are outside this release’s scope.

The 1.0.1 performance update speeds up loading and keeps movement responsive on slower machines while preserving visual settings. See [the validation and limits](docs/PERFORMANCE-UPDATE.md).

## Controls

| Action | Control |
| --- | --- |
| Move / run / jump | WASD / Shift / Space |
| Look | Mouse |
| Recover, turn, bind, read, interact | E |
| See remembered architecture and clues | R |
| Recall the latest sanctuary | G |
| Investigation desk / map / pause / photo | Tab / M / Esc / P |
| Throw / aim / drink / next potion | Click / hold click / F / Q |
| Choose a memory or ending | Click, or 1 / 2 |

At the cauldron, circle the mouse to stir. Hold Space for bellows, C for the damper, B to bottle, X to empty, Esc to leave. Visit the Alchemy page in the investigation desk for the recipes.

## Graphics and loading

High quality, render scale 1, and disabled automatic quality reduction are the defaults. Original terrain, water, shadows, shaders, material detail and quality tiers are retained. Exact geometry is prepared during development and loaded from compressed arrays, reducing browser construction work. Settings offer Low through Ultra, plus an optional Performance preset that retains full resolution and detailed art while using lighter reflections and light shafts. High remains the default.

The game loads a roughly 28 MB compressed world and 10 MB of prepared visual assets, plus code and fonts. Startup depends on connection and graphics hardware; see the case study for measured local results.

## Develop and verify

```sh
npm install
npm run prepare
npm run prepare:visuals
npm run build
npm test
node tools/prepared-check.mjs
```

Browser checks use an isolated Playwright/Chromium context. Set PLAYWRIGHT_CORE to an installed playwright-core entry file, then run tools/campaign-check.mjs and tools/prod-check.mjs. The campaign check exercises every decision/ending combination, real E interactions and bridge walking. Human usability testing remains outstanding; use docs/PLAYTEST-KIT.md.

The staged gameplay trailer is rendered in the real game at High, with its own score. tools/films/emberwake.mjs is the reproducible shot script; tools/film.mjs supports FFMPEG_PATH.

## Attribution

The original rendering engine, alchemy, physics, surrounding island, many assets, synthesis and core systems come from [Tria Prima](https://github.com/winchxyz/tria-prima). Emberwake adds its identity, authored campaign, memory mechanics, environments, story, interfaces, original score and release improvements. The upstream copyright notice and library/font licenses remain included. Present the project as an authored extension; docs/UPSTREAM-README.md preserves the upstream description.
