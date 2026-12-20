# Handoff: studio

State on 2026-12-19: template built and audited. Lives in `studio/` on branch `claude/project-thread-8hu0vr` of the crm fork.

- Build: `python3 -I build.py` writes `dist/index.html` (single file, font inlined), `dist/tokens.css`, `dist/tokens.json`. `dist/` is gitignored.
- Edit `src/app.js` and `src/app.css`, never `dist/`.
- Screens are functions in `R` inside `src/app.js`. Shared components are in `ui`.
- Audit used: Playwright at 1440 and 375, normal and reduced motion. Checks: one visible primary button per screen, no italic computed style, only Mona Sans, no page overflow, no source-site words, no console errors. Drag, menu move, stamp, cmd-K, add contact, empty state and form validation were exercised.
- Next: connect to the crm API, auth, a per-client `brand.json`, hosting.

## 2026-12-20: content agents and creator dashboard

- Added 8 Haiku subagents in `.claude/agents/` plus `content/brief.md` and `content/AGENTS.md`.
- Added the Content section (8 screens) to `src/app.js`, data in `data.json` `content`, strings in `brand.json` `copy`.
- Saved state from before this change gets the sample content merged in on load.
- Audited at 1440 and 375 (normal and reduced motion): one primary per screen, no italics, Mona Sans only, no overflow, no console errors. Interaction script covered idea to script, carousel, brain edit, calendar drag, edit notes, approve to trials, footage sort, reload persistence.

## 2026-12-20: M A R K E T. rebrand

- Renamed to `M A R K E T.` (screen readers hear `spoken`, "Market"). Saved state from the old `studio:brightline` key is read once through `legacyKeys`.
- New default theme `red` ("Red glass"): a theme with `glass: true` adds `surface`, `nav`, `edge`, `backdrop`, `muted` and a `dark` block; `build.py` turns them into tokens and the page sets `data-glass`. In light glass, text sitting straight on the red is white and panels switch back to ink.
- Gear intro (`intro()` in `src/app.js`): 3.3 s, once per browser session, skippable, skipped for reduced motion. The big gear hands off into the sidebar mark. Built from the Cinetic direction notes, as SVG and Web Animations, no audio.
- Audited at 1440 and 375, light and dark, normal and reduced motion: intro ends on the mark, one primary per screen, no italics, Mona Sans only, no overflow, no console errors, no dark text left on the red.
