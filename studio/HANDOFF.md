# Handoff: studio

State on 2026-12-19: template built and audited. Lives in `studio/` on branch `claude/project-thread-8hu0vr` of the crm fork.

- Build: `python3 -I build.py` writes `dist/index.html` (single file, font inlined), `dist/tokens.css`, `dist/tokens.json`. `dist/` is gitignored.
- Edit `src/app.js` and `src/app.css`, never `dist/`.
- Screens are functions in `R` inside `src/app.js`. Shared components are in `ui`.
- Audit used: Playwright at 1440 and 375, normal and reduced motion. Checks: one visible primary button per screen, no italic computed style, only Mona Sans, no page overflow, no source-site words, no console errors. Drag, menu move, stamp, cmd-K, add contact, empty state and form validation were exercised.
- Next: connect to the crm API, auth, a per-client `brand.json`, hosting.
