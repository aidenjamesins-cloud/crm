# Studio CRM dashboard: one prompt for Claude Code

The rebrand kit (PART 3), Aiden's taste rules and what the first build taught, rewritten in the five-block structure from Superdesign's "Claude Code Design Prompts" guide: a DESIGN.md first, an anti-slop gate, reference-grounded screens with every state listed, a screenshot loop, and component reuse.

Paste everything inside the code block into a fresh Claude Code session at the root of the repo you want to build in. Swap the four lines under INPUTS first. Claude stops twice for your OK: after DESIGN.md and after it confirms the direction.

```text
You are a senior product designer and front-end engineer. Build a CRM-style
client dashboard as a reusable, rebrandable template. It carries the look of
REFERENCE below but none of its words, photos, names, prices or claims. Every
label, name and number is neutral placeholder data I can swap per client.

INPUTS
- Business name: Brightline Studio            (placeholder, swap per client)
- REFERENCE (look only): https://stellular-malabi-5a8d6e.netlify.app
- Repos to survey: every repo attached to this project
- Ship to: a claude/ branch and a pull request. Never push to main.

HOW TO WORK
- Work in steps. Output files, not chat. Reply in 5 lines max per step.
- Generate from config. Never hand-write near-duplicate screens.
- Never re-read files you wrote. Never hand-edit built output.
- Ask questions only at the two STOP points below.

============================================================
BLOCK 1. DESIGN SYSTEM FIRST (write DESIGN.md, then STOP)
============================================================
Audit before designing. List the attached repos; for each CRM or dashboard
repo write one line: what it is, stack, licence, what is reusable (data model,
pipeline board, contact table, auth, API). Pick ONE base in three sentences.
Prefer the smallest stack that gives contacts, deals or stages, tasks, an
activity timeline and forms. Prefer MIT over AGPL. Reuse its data model; do
not rebuild what it already does.

Open REFERENCE, read its CSS custom properties, screenshot it at 1440 and 375,
and extract its design language into rules. Write DESIGN.md at the template
root with these rules, which you follow every time:

- Type: Mona Sans variable only. Wide cut (font-stretch 125%) for headings and
  big numerals, regular width for UI. Scale 56 / 28 / 17 / 14. Never condensed.
  NO ITALICS ANYWHERE, enforce it in CSS. Never Inter, Roboto, Arial, Archivo,
  Instrument Sans, serif or system-ui as the face. Care about letter spacing.
- Colour: background #FAFAF8 on a light heathered grey ground; ink #111111;
  ONE action colour #C8372D (hover #B03028) used for the single main action
  per screen; sky #D8EAF8 for wells, bands and selected rows; secondary button
  #E9EDF0 with a 1px #111 border; gold glow 0 0 18px 4px rgba(214,186,112,.55)
  on ONE highlighted element only. Max 3 colours + 1 accent. All as variables.
  Dark mode derived from ink and sky.
- Colour themes: 8 selectable palettes, each with bg, ground, ink, action,
  actionHover, sky. Default "Clinical" (the palette above), then Harbor, Sage,
  Sandstone, Graphite, Blush, Ocean, Marigold. Every action colour must pass AA
  with white text. No purple or indigo, no gradients.
- Shape: pill buttons (999px), 10px radius on cards and inputs, 4px spacing
  unit, soft frosted-glass nav, inner top highlight
  inset 0 1px 0 rgba(255,255,255,.6), light grain on the ground.
- Marks: hairline, instrument style. A dial with one accent tick for progress.
  No helix, swirl, sparkle or gradient blob. A swappable wordmark slot.
- Motion: only transform, opacity, clip-path, stroke-dashoffset. Easing
  cubic-bezier(.2,.7,.1,1), durations 150 / 400 / 1200 ms. Motion explains or
  rewards: progress fills, stage changes, number tick-up, a stamp on
  completion. Every animation has a prefers-reduced-motion fallback.
- Copy: outcome first, plain and blunt. Realistic placeholders: Jordan Ellis,
  (727) 555-0142, youremail@gmail.com. Never Lorem ipsum. Invent no claims,
  ratings, reviews, credentials or results; mark anything unknown TBC.
- One brand.json holds name, wordmark SVG, colours, themes, font, motion,
  stage names and next actions, services, sources, tags, roles and every UI
  string. A one-command build regenerates tokens.css, tokens.json and all
  labels from it.
- Forbidden: three rounded cards in a row as decoration, boxes or glass over
  photos, more than one filled primary button on a screen, 0.1-opacity shadows
  on everything, emoji icons, centred-everything layouts.

Do NOT build UI yet. Show me the repo survey, the base pick and DESIGN.md.
STOP and wait.

============================================================
BLOCK 2. ANTI-SLOP GATE (confirm, then STOP)
============================================================
Before any UI, confirm back:
1. The direction by name: "Ultra Clinical instrument". Calm off-white, ink
   type, hairline dials, one red action. Not "modern and clean".
2. The exact font settings, the 8 theme palettes and the primary action for
   each screen, in one list.
3. That hierarchy comes from type and space, not borders and boxes.
4. That you read DESIGN.md and will obey it.
STOP and wait for my go-ahead.

============================================================
BLOCK 3. SCREENS (match the reference, cover every state)
============================================================
Match REFERENCE for sidebar and topbar structure, card density, row height and
spacing rhythm. Use DESIGN.md tokens only. Mobile-first; usable at 375, 768 and
1440. On phones the one primary action moves to a sticky bottom bar with the
SAME wording as on desktop. Keyboard navigable, visible focus, AA contrast.

1. Overview. 4 KPI tiles with sparklines and tick-up numbers (gold glow on one),
   pipeline summary by stage, tasks due today, recent activity.
   Primary: "Add contact".
2. Pipeline board. Stages are config; default Requested, Scheduled,
   In progress, Review, Plan, Active, each with a "next action" label. Drag
   cards between stages, plus a "move to" menu on each card for touch and
   keyboard. Each card is a living slip: fields fill in, a track fills one
   segment per stage, and the last stage stamps the card. Primary: "Add card".
3. Contacts table. Search, stage / tag / source filters, saved views, bulk tag,
   move and delete (delete asks to confirm and names what is lost), tags.
   Stacked rows under 700px. Primary: "Add contact".
4. Contact detail. Progress dial, ONE next action button taken from the stage,
   timeline (stage changes marked in the action colour), notes, tasks, files,
   details.
5. Tasks. List and week views. Primary: "Add task".
6. Forms and lead intake. Field builder (show / required), live preview with
   validation, source tagging, embed code. A test submission lands in the first
   stage with its source. Primary: "Copy embed code".
7. Reports. Conversion by stage, lead sources, first reply time. Real charts,
   accessible colours, text alternatives.
8. Settings. Brand (name, live colour preview, the 8-theme picker shown as
   swatch cards, light / dark / match device), stages (rename, next action,
   add, remove), custom fields, users and roles, integrations (marked not
   connected), reset sample data. Primary: "Save changes".
Also: a command palette on Cmd/Ctrl+K (go to any screen, find any contact,
add contact, add task, switch light or dark, "Theme: <name>" for each theme);
the theme choice is remembered and works in dark mode.

Cover every state, not only the happy path: loading skeletons, empty (with one
clear way forward), error with retry, one row with very long text, and the
mobile reflow.

============================================================
BLOCK 4. SCREENSHOT, COMPARE, REFINE
============================================================
Run the app. Screenshot every screen at 1440 and 375, once normally and once
with reduced motion, plus the overview in all 8 themes and one theme in dark.
Then give me a specific diff, not a vibe check. Check and list:
- exactly one visible filled primary button per screen
- zero elements with an italic computed font-style
- Mona Sans is the only font family in use
- no horizontal page overflow at 375
- no words, names, photos or prices from REFERENCE
- tokens only, no stray hex values in components
- reduced motion leaves no movement
- zero console errors
- drag, move menu, stamp, cmd-K, add contact, empty state and form
  validation all work
Compare against the REFERENCE screenshots for spacing, hierarchy, type size and
alignment. Fix only what differs, re-run, and show before and after. Do not tell
me it "looks good". Show the rendered result.

============================================================
BLOCK 5. COMPONENTS: REUSE, THEN DOCUMENT
============================================================
Inventory the chosen repo's existing primitives (button, input, table, card,
modal) with paths and props, and reuse them where the stack allows. Flag what
is genuinely new. Never hand-roll a second button style.
Components to have: Button, Input, Select, Table, Card, Well, Stage card, Dial,
KPI tile, Timeline, Tag, Modal, Toast, Command palette, Theme picker, empty /
loading / error states. Document every one with variants and states on a single
/components page, including the 8 themes and the colour tokens.

============================================================
DELIVER
============================================================
- A running preview link and a pull request from the claude/ branch.
- README: "Rebrand in 10 minutes": edit brand.json (name, wordmark, colours or
  pick a theme, stages, services, strings), run one command.
- A "what I reused from which repo" list and a TBC list: auth, hosting, real
  CRM sync, file storage, integrations, data privacy.
- Keep HANDOFF.md current so a new session can pick up cold.
```

## Why it is built this way

- Block 1 gives Claude the design memory it lacks between sessions: the taste rules live in DESIGN.md and brand.json, not in chat.
- Block 2 forces one named direction before code, which is the cheapest way off the generic default.
- Block 3 names the states Claude skips (loading, empty, error, long text, mobile) and the one primary action per screen.
- Block 4 is the screenshot loop, with Aiden's audit list as the diff checklist.
- Block 5 stops drift by reusing primitives and documenting them on one page.
- The one variable that decides the result is the reference. For a new client, swap REFERENCE for their live site and keep the rest.
