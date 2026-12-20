# Studio: a rebrandable CRM dashboard template

A client-neutral CRM and progress dashboard. Every colour, size, label, stage name and sample record comes from two files, so one template serves any small business.

- `brand.json`: name, wordmark, colours, font, motion, stages, services, sources, tags, roles and every UI string.
- `data.json`: sample records, shaped like the `crm` Prisma models.
- `build.py`: reads both and writes `dist/` (Python 3 standard library only).

## Rebrand in 10 minutes

1. Open `brand.json`.
2. Set `name` and `short`.
3. Paste the client's logo SVG into `wordmark`. Keep it one colour (`currentColor`) so it works in dark mode.
4. Set `colors`: `bg`, `ink`, `sky` (wells and selected rows) and `action` plus `actionHover` (the one main action per screen). Keep to 3 colours and 1 accent. Or pick one of the 8 `themes` and set `defaultTheme` to its id.
5. Rename `stages` and their `next` actions to the client's process. Add or remove stages freely.
6. Edit `services`, `sources`, `tags` and any string under `copy`.
7. Run `python3 -I build.py`, then open `dist/index.html`.

To check a colour before committing it, open Settings in the built page: action and well colours preview live, and Save changes downloads an updated `brand.json`.

## What is built

| Screen | What it does |
| --- | --- |
| Overview | 4 KPI tiles with sparklines, pipeline by stage, tasks due today, recent activity |
| Pipeline | Drag cards between stages, or use each card's menu (touch and keyboard). Cards are living slips: the track fills per stage and the last stage stamps the card |
| Contacts | Search, stage, tag and source filters, saved views, bulk tag, move and delete |
| Contact detail | Progress dial, one next action, timeline, notes, tasks, files, details |
| Tasks | List and week views |
| Forms | Field builder, live preview with validation, source tagging, embed code. Test leads land in the first stage |
| Reports | Conversion by stage, lead sources, first reply time |
| Settings | Brand preview, stages, custom fields, users and roles, integrations, reset sample data |
| Components | Every component with its variants and states |

Colour themes: 9 palettes in `brand.json` `themes` (Red glass, the default, then Clinical, Harbor, Sage, Sandstone, Graphite, Blush, Ocean, Marigold). Each action colour passes AA with white text. Viewers switch in Settings, on the Components page, or with cmd-K ("Theme: Sage"); the choice is remembered and works in dark mode. Add or edit a theme by adding an entry with `id`, `name`, `bg`, `ground`, `ink`, `action`, `actionHover` and `sky`.

Also: command palette (Cmd or Ctrl + K), empty, loading and error states, dark mode, and a reduced-motion fallback for every animation.

## Content section (creator dashboard)

Eight screens under Content in the sidebar, rebuilt from a public creator setup post (look and features only):

| Screen | What it does |
| --- | --- |
| Studio | Type an idea, get a script draft. Recent scripts, what is coming up, how full your brain is. |
| Brain | Your story, voice, audience, offers and wins. Tap a line to fill it. Empty lines go to Claude as TBC. |
| Insights | Views, followers, posts, saves. Posts sorted into make again, needs a new hook, never again. |
| Calendar | Month grid. Drag a post to a day, or tap it to move it. A list on phones. |
| Scripts | Script cards, a detail view, a carousel draft, and "Copy prompt for Claude". |
| Edit room | Notes pinned to exact seconds, a styling board, and Approve. Approving makes 3 trial hooks. |
| Footage | Folders (talking head, green screen, B-roll, remakes) and a sort-by-name button. |
| Trial reels | 3 hooks per approved video. Nothing is marked to post without your yes. |

There is no AI backend. Every "Copy prompt" button builds a prompt from your Brain and names the agent in `.claude/agents/` that should run it (mapping in `brand.json` under `agents`). Sample content lives in `data.json` under `content`. See `content/AGENTS.md` for the agents.

## Rules baked in

No italics anywhere (enforced in CSS). Mona Sans only. One primary action per screen; on phones it moves to a sticky bar with the same wording. Motion uses transform, opacity and dashoffset only. Realistic placeholders.

## What was reused

- From `crm` (this repo, MIT): the data model. `data.json` mirrors `Contact`, `Company`, `Deal` (stage, amount), `Activity` types (NOTE, CALL, EMAIL, MEETING, STAGE_CHANGE), `RecordSource`, `FieldDefinition` and `FormSubmission`. Stages are config here instead of the `DealStage` enum.
- Mona Sans variable font from `@fontsource-variable/mona-sans` (SIL OFL 1.1, see `fonts/OFL.txt`).
- Visual tokens measured from the live Ultra Clinical site. No words, photos, names or prices were taken from it.

## Not included yet (TBC)

- Real account data for Insights, real video playback, style learning from a link, and posting trial reels. All four need outside services.

- Auth and roles enforcement. Roles are displayed only.
- Hosting and a backend. Data lives in the browser's localStorage.
- Real CRM sync. The next step is to point the screens at the `crm` API (`apps/api`) instead of `data.json`.
- File storage, email, calendar, payments and SMS integrations.
- Data privacy review before any real client data goes in.
