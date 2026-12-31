# ✦ Moonroom

A cozy, animated local-first productivity companion inside a handcrafted pixel room. A timer, quests, stats, and collectible decorations.

![Moonroom original pixel room — night](assets/night-room.png)

![Moonroom original pixel room — day](assets/day-room.png)

## Start here

**No install or account:** open `dist/moonroom.html` in a browser. Everything works offline; the standalone file includes all JavaScript, CSS and artwork.

For development with Node.js 20+:

```sh
npm run build  # recreate the offline standalone HTML file
npm test       # deterministic engine and bundled-controller tests
npm start      # local HTTP server at http://127.0.0.1:4173
```

## Features

- A timestamp-driven focus and break timer, with adjustable durations, pause/resume and reset. Delayed/background tabs settle correctly when reopened.
- A task checklist, selection for each focus session, and all/open/done filters.
- Real personal session history, a seven-day activity chart and day streak. No synthetic usage data.
- Animated night sky, drifting pixel clouds, tea steam, lamp glow and subtle character idle/typing motion. Discoverable points in the room; switch between day and night. Motion can be switched off, and system reduced-motion preferences are respected.
- Four collectible decorations earned after 1, 3, 5 and 10 completed focus sessions. Equip or remove earned items.
- Local storage and JSON export/import; no tracker, cloud login, external libraries, remote fonts, or API keys. The UI is silent.
- Keyboard-operable controls, visible focus indicators, mobile layout and reduced-motion support.

## How it works

`src/engine.js` contains pure timer, task, reward and statistics functions. `src/scene.js` paints original pixel art using only canvas primitives. `src/app.js` is the browser controller. `build.mjs` packages the same source into a standalone document. `tests/engine.test.mjs` verifies the state model; CI runs tests and the build.

Timers use an absolute end timestamp; only reaching the end of a focus timer records a session. Breaks and abandoned timers do not count. A streak includes consecutive local calendar days with one or more completed sessions.

## Data & accessibility

The app stores only your task text, settings, equipped decor and focus history in your browser. Browser private mode or file restrictions may disable persistent storage; export a JSON backup if so. Import replaces the current journal only after confirmation. Browser timers depend on the system clock, and are not an alarm service.

Original illustration code and Moonroom Pixel display font (a custom 5×7 bitmap design), no downloaded sprites or proprietary fonts. MIT licensed. The included font is embedded directly in the standalone HTML, so it also works offline. Source for the original font is in assets/make-pixel-font.py.

The optional browser smoke test can be run with Playwright and its Chromium installed: `node tests/browser-smoke.cjs` (or set `CHROMIUM_PATH`). The core app and default tests need no external dependencies.
