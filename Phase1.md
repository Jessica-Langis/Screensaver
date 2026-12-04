# Phase1

Refinement pass after build phases 1–7. Goal: make the existing world feel alive this winter, using what is already built. Read DESIGN.md for the full spec; this file sets scope and order only.

## Ground rules

- Work in the existing single HTML file. Reuse the existing world state, renderer, weather engine, ground state and director. No new dependencies, no rewrites.
- Do one session at a time (A, then B, then C). Stop after each session so it can be checked on the TV before the next starts.
- Winter only. Do not build spring, summer or autumn content in this phase.
- No travel, trip, or close-up town work.
- Keep everything that works today: clock readability and contrast floor, 8 pm dim and 11:30 pm near-black, burn-in drift, weather fallback, cached state, all existing preview parameters.
- Sizes follow DESIGN.md (80" TV viewed from 12 ft): animals and props at least 4–5% of screen height, no hairlines.
- Performance stays at capped resolution and around 30 fps.
- Add a preview parameter only when it is needed to test something below.

## Session A: turns that feel like turning your head

The camera turns between views every few minutes, so this is the change seen most often.

- One continuous sky across all compass views during a turn: no seam, no jump in color, clouds or stars. The sun and moon stay at their true bearings.
- The horizon line stays at the same height through the whole turn.
- Neighbouring views share edge geometry (ridgelines, tree lines, the shoreline) so the landscape is continuous, not two pictures sliding past each other.
- Parallax stays consistent: far mountains move slowest, near trees fastest, using the same speeds in every turn.
- Up and down tilts follow the same rules: the sky stays continuous when tilting up, and the ground line rises smoothly into the cutaway when tilting down.
- Keep the existing 20–40 s eased turns and 3–8 min dwell.

Check: `?hour=16&weather=clear` and `?hour=21&moon=full`, then watch several turns in each direction, including up and down.

## Session B: winter life in every view

Quiet stretches should still have small, restrained motion. Spread it across views rather than concentrating it at the lake. Long calm periods remain normal.

- Ambient motion in every view: wind in trees, snow blowing off ridgelines, chimney smoke in the valley, drifting snowfall when it's snowing.
- Winter wildlife outside the lake: a raven or hawk crossing the valley, deer in the south foothills at dawn and dusk, an owl at dusk.
- Animal tracks appear after fresh snow and fade over the following days.
- The freight train's headlight crosses the valley a few times each night.
- Activity follows time of day and weather. Less activity in storms and at night.

Check: `?season=winter&hour=7`, `?season=winter&hour=17&weather=snow`, `?season=winter&hour=22`.

## Session C: December events

These are time-limited, so they come before anything seasonal.

- Geminids: more frequent meteors in the up view on clear nights around December 13–14, shown only when cloud cover allows.
- Holiday lights on the lookout and town through December, removed automatically afterwards.
- Santa's sleigh crosses the sky on Christmas Eve night.
- The director favours the up view on clear Geminid nights and the valley on December evenings.

Check: `?moment=meteors&hour=23&weather=clear`, `?hour=19&view=east` with a December date, and Christmas Eve night.

## Later (not this phase)

1. Director: stay longer while activity is underway, turn toward a view shortly before a scheduled event, avoid repeats.
2. Snow, frost and ground state consistent across all views.
3. Spring, built in February.
4. Summer and autumn, before each arrives.
5. Travel and the town up close.
