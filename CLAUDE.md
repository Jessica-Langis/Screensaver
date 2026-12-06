# Lookout — repository instructions

Performance is the highest engineering priority. Preserve saved data, screen safety and core exclusions regardless of performance. One self-contained Canvas 2D HTML renderer; small native offline distribution files allowed. No libraries, external artwork, backend, 3D rewrite or cross-PC sync. One codebase, shared initial seed, independent local worlds.

## Start each session
1. Read `START_HERE.md` and the current status row in `Phase1.md` or `Phase2.md`. Read only the active milestone and relevant DESIGN sections. Consult `ARCHITECTURE.md`, `TESTING.md`, `CODE_MAP.md` on demand; owner preferences in `WORKING_PREFERENCES.md`.
2. Inspect git status and actual relevant functions; supplied snapshot findings may be stale. Protect uncommitted owner changes. Audit first; do not rebuild working features.
3. Implement one coherent authorized milestone or subtask. A roadmap is not authorization for the entire build. Phase 2 requires explicit approval after Phase 1 acceptance.
4. Record comparable performance before/after, targeted functional and visual tests, storage safety where relevant. Never claim real-device FPS from static/headless tests. Stop or simplify on material regression; report blocked gate if device evidence unavailable.
5. Update only the active roadmap ledger with concise evidence and next item. Leave working build; no commit/push/deploy without permission.

## Non-negotiables
- No normal display clock/date/text/UI, no reserved clock area; internal time remains. No visible humans or violence; existing distant Christmas sleigh exception without recognizable person. No Up tree ring.
- 22:00 dim, 23:00 near-black, civil dawn recovery; no fixed bright UI. Target stable 30 FPS, 1080 default, adaptive device-local quality. Pause hidden rendering and avoid invisible night work.
- Preserve preview parameters; any query parameter isolates production state/cache writes. Separate real elapsed time, animation delta and preview. Preserve stable IDs, data migration, rollback and local backups. No giant catch-up loops.
- Offline after initial hosted cache priming; standalone file opens without service worker. No network dependency for core world; no forced refresh or stale save overwrite. Multiple PCs independent; tabs sharing storage require safe writer ownership.
- Keep scope tight, reuse existing helpers, bounded caches/particles/events, no speculative abstractions. Favor simple reversible solutions. Be direct; distinguish actual test results, assumptions and proposals. No parallel agents by default.

`DESIGN.md` defines product requirements; phase files define scope/order and status; architecture/testing files define contracts and evidence. If conflict arises, newer explicit owner decision wins; report and resolve documentation conflicts before implementation. No silent waivers.
