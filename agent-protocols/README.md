# Agent Protocols — Quick Invocation Reference

Always attach both files:
```
@.cursor/rules/agent-protocols/orchestrator.mdc
@.cursor/rules/agent-protocols/project-adapter.mdc
```

---

## Variant 1 — main model only (medium / medium-high)

```
@.cursor/rules/agent-protocols/orchestrator.mdc
@.cursor/rules/agent-protocols/project-adapter.mdc

Run variant 1 (Composer 2.5 only).
Task: <your task>
Start at phase 01. Announce each persona switch.
Do not declare done until verify gates pass and the self-report is filled.
```

## Variant 2 — main model + Sonnet 4.6 (design) + Gemini 3.1 Pro (critic) (high complexity)

```
@.cursor/rules/agent-protocols/orchestrator.mdc
@.cursor/rules/agent-protocols/project-adapter.mdc

Run variant 2 (Composer 2.5 + Sonnet 4.6 for design, Gemini 3.1 Pro for critic).
Complexity: high
Task: <your task>
Start at phase 01. Announce each persona switch. At phase 03 spawn a Sonnet 4.6
design subagent if the architecture is ambiguous. At any critic escalation, spawn
a Gemini 3.1 Pro critic subagent as described in the protocol.
```

## Variant 3 — Sonnet 4.6 Plan Mode + main model from Phase 04 (high complexity / high ambiguity)

Run Sonnet 4.6 in Cursor Plan Mode for Phases 01-03. Review the plan. Then:

```
@.cursor/rules/agent-protocols/orchestrator.mdc
@.cursor/rules/agent-protocols/project-adapter.mdc

Phases 01-03 are already complete via Plan Mode (see plan below).
Start at Phase 04 (Implement). Use the plan as the decision log — do not re-plan.
Create the working memory file from the plan content below, then implement.

[paste a link to the Sonnet 4.6 plan here]
```

---

## Single-phase invocation

Attach only the phase you need:

```
@.cursor/rules/agent-protocols/05-red-team.mdc

Red-team only: review my uncommitted changes for security regressions.
Do not implement fixes — list concrete bugs with file:line.
```

---

## File map

| File | Purpose |
|------|---------|
| `orchestrator.mdc` | Entry point; pipeline definition, hard-gate contract, run variants |
| `01-intake-decompose.mdc` | Planner — restate goal, success criteria, complexity |
| `02-context-grounding.mdc` | Planner — read before edit, verify every reference |
| `03-design-tradeoffs.mdc` | Planner — design, alternatives, edge cases, decision log |
| `04-implement.mdc` | Implementer — minimal diff, follow conventions |
| `05-red-team.mdc` | Critic — adversarial self-critique checklist |
| `06-verify.mdc` | Verifier — run gates, paste real output, fill self-report |
| `07-reflect-retry.mdc` | Retry loop — diagnose, cap 5, re-plan at iter 3 |
| `working-memory.mdc` | Context offloading — task-memory file protocol |
| `escalation-subagents.mdc` | When and how to spawn critic/design subagents |
| `failure-modes.md` | Catalog of cheap-model failure modes and counters |
| `project-adapter.mdc` | **Edit this** — your commands, docs, security gates |
| `templates/task-memory.md` | Working-memory file template |
| `templates/self-report.md` | Verifier self-report template |
| `templates/red-team-checklist.md` | Critic checklist template |
| `scripts/verify.ts` | Runs all gates; auto-detects package manager |
