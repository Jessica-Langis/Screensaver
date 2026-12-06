# Start here — Lookout build package

Revision 2026-12-05. Planning only; no new implementation or device acceptance. Current baseline supplied `index(8).html` (copy may be named `index.html` in repository). Start P1-00 unless the live repository has verified progress.

## Reading router
| Task | Read |
|---|---|
| Every session | CLAUDE.md, active roadmap status and milestone |
| Scene / visual work | DESIGN.md sections 4–6 and active scene |
| Performance, state, offline | ARCHITECTURE.md applicable contract |
| Tests | TESTING.md relevant rows |
| Finding code | CODE_MAP.md, then search current HTML |
| Owner working preferences | WORKING_PREFERENCES.md if needed |

Do not ingest all files every session. Phase 1 is a polished winter release; Phase 2 a full persistent four-season world. Preserve old MDs in git history or outside working instructions; avoid simultaneous `Claude.md` and `CLAUDE.md` (case-insensitive Windows). Replace conflicting old instructions. Keep actual app HTML unchanged when installing this documentation.

## Initial Claude prompt
Read CLAUDE.md and START_HERE.md. Begin P1-00 only. Audit working tree and reconcile snapshot findings with actual code. Preserve existing functionality and owner changes. Establish reproducible baseline and storage isolation; add minimal opt-in diagnostics if needed. Report actual tests, unavailable device evidence and next milestone in Phase1.md. Do not commit, push or deploy. Performance is the top engineering priority.

## Milestone handoff template (append to active roadmap, not a new file each session)
```text
ID/subtask:   Status: pending / in progress / implemented-unverified / failed / accepted / owner-waived
Baseline/version + files/functions changed:
Tests (environment, exact preview/fixture, actual result):
Performance (before/after, sample duration, comparability):
Storage/migration/release safety:
Visual/device checks outstanding:
Decision/trade-off/blocker:
Next authorized item:
```

Use fresh context for the next independent task. Never mark a gate accepted merely because code parses.
