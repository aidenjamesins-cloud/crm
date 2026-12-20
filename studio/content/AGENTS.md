# Content agents

Eight small agents, one per job group, in `studio/.claude/agents/`. Open Claude Code in `studio/` and they load on their own.

| Agent | Use it for |
| --- | --- |
| content-strategist | 90-day plans, themes, series, batch days, calendars, repurposing |
| audience-researcher | Audience wants and fears, DM analysis, gaps, funnel stages, positioning |
| brand-voice | Voice guide, founder story, feed look, pinned posts, highlights, series |
| sales-marketer | Launches, DM flows, objections, case studies, lead magnets, waitlists |
| reels-carousels | Reel scripts and carousel copy |
| monetisation | Digital products, price rises, add-ons, affiliates, pitches, communities |
| hook-writer | Opening lines for any post |
| growth-coach | Sprints, insight reviews, profile audits, collabs, SEO, monthly review |

Example: "Use hook-writer: 8 question hooks about first-time home buying."

## Why they are cheap to run

- Each runs on Haiku, the smallest model, with one tool (Read).
- Each reads one short file, `content/brief.md`, instead of asking you questions or reading the repo.
- Each prompt is about 350 words, so the fixed cost per call is small.
- Output is a table or list only: no preamble, no recap, one pick instead of a menu.
- An agent that lacks data (insights, DMs, captions) asks for the paste in one line and stops, instead of guessing at length.

Fill in `content/brief.md` first. Swap it per client.

The job lists are adapted from a public set of 60 Claude prompts (socialwithphilip on Instagram), rewritten as agent instructions.
