# Cheap-model failure modes and protocol counters

| # | Failure mode | What it looks like | Protocol counter |
|---|---|---|---|
| 1 | Wrong problem | Model solves something adjacent to the real task | Phase 01: restate goal in own words; ask if different |
| 2 | Silent assumption | Uses an API/path it has not verified | Phase 02: anti-assumption rule; verify every reference |
| 3 | First-idea tunnel vision | Commits to the first plausible approach without considering alternatives | Phase 03: mandatory alternative; decision log |
| 4 | Scope creep | Adds unrequested features or drive-by refactors | Phase 03: confirm scope; Phase 04 minimal-diff rule |
| 5 | Fabricated verification | Says "should pass" or "looks fine" without running gates | Phase 06: paste real output; hard gate |
| 6 | Premature done | Declares task complete with stubs, TODOs, or untested code | Hard-gate contract in orchestrator; self-report gate |
| 7 | Confirmation-bias self-review | Self-critique that only confirms the implementation | Phase 05: adversarial mindset; "assume a bug exists" |
| 8 | Gate gaming | Deletes a test or loosens a type to make the gate pass | Phase 06 explicit prohibition |
| 9 | Doom loop | Blind patching that breaks something else each iteration | Phase 07: diagnose before editing; cap 5; re-plan at 3 |
| 10 | Decision drift / flip-flop | Reverses a design decision without noticing | Decision log in task-memory; check before each retry |
| 11 | Invented API | Uses a symbol/path it has not verified exists | Phase 02 + Phase 04 rule 5 |
| 12 | Lost context | Forgets early decisions after context compaction | Working-memory protocol; git drift check |
| 13 | Stale file-ledger | Trusts memory of a file that has since changed | Git drift check in working-memory.mdc |
| 14 | Scope re-opening | Re-plans during implementation | Phase 04: "execute the design; return to 02 if needed" |
| 15 | Hidden deferral | Hides a TODO or hardcoded stub instead of reporting it | Phase 04 rule 4: explicit callout or it is not done |
| 16 | Test-less new behavior | Adds behavior with no test, claims done | Phase 06 rule 3: new behavior must have a test |
| 17 | Context stuffing / rot | Window filled with raw dumps, past reasoning, irrelevant files — attention degrades | Working-memory distil rule; Phase 02 step 4 (context hygiene); explore subagent for broad search |
