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
- Default theme `red` restyled the Softriver way (`style: "softriver"` sets `data-style`): warm off-white, white cards with a 1px ring and 22px radius, uppercase labels, ink pill primary with an arrow chip, a faint red aura, and one red grain-mesh glass card per screen (the `.glow` KPI). The intro plays on the same red mesh. Earlier "Red glass": a theme with `glass: true` adds `surface`, `nav`, `edge`, `backdrop`, `muted` and a `dark` block; `build.py` turns them into tokens and the page sets `data-glass`. In light glass, text sitting straight on the red is white and panels switch back to ink.
- Intro (`intro()` in `src/app.js`), modelled on the OVI logo entrance: a drop falls into the gear hub, a ripple, a beam races round the rim as it draws, the name spreads out from the centre, then the gear hands off into the sidebar mark. 3.4 s, once per session, skippable, skipped for reduced motion, "Replay intro" in cmd-K. Dash lengths come from getTotalLength (pathLength with non-scaling-stroke renders dotted in Chromium).
- Saved state remembers which default theme it was saved under (`base`); when `defaultTheme` changes, old saves move to the new default unless the viewer picks a theme again.
- Audited at 1440 and 375, light and dark, normal and reduced motion: intro ends on the mark, one primary per screen, no italics, Mona Sans only, no overflow, no console errors, no dark text left on the red.
- Detail pass: a hairline watch movement (minute track and two meshing gears, slow turn) fixed top right behind the content, hidden under 700 px; `01 / 16` index kickers above page titles; the sidebar gear advances one tooth per page change; cards rise in and sparklines draw on each page; a red glow trails the pointer behind the cards and a faint one follows it inside a hovered card; the red card's light drifts. Titles are red gradient text, the brand's period, index numbers, active nav icon, link underlines and card-title dots are red. All motion is off for reduced motion; pointer effects need a fine pointer.
