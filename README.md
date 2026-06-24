# Composer Enhanced — Portable Setup

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A manually-invoked Cursor rule library that forces cheaper, non-thinking models
(e.g. Composer 2.5) through an explicit engineering pipeline: plan → implement →
self-critique → verify. The goal is to trade extra tokens and time (2-5x is
acceptable) for the model catching its own mistakes before they reach running
code — effectively simulating a thinking/premium model through process rather
than raw capability.

---

## Installation (2 steps)

### Step 1 — Copy the folder

Copy the `agent-protocols/` folder from this export into your project's
`.cursor/rules/` directory:

```
your-project/
└── .cursor/
    └── rules/
        └── agent-protocols/       ← copy here
            ├── orchestrator.mdc
            ├── 01-intake-decompose.mdc
            ├── ...
            ├── project-adapter.mdc   ← fill this in (step 2)
            ├── templates/
            └── scripts/
```

### Step 2 — Add working-memory dir to .gitignore

The protocol creates per-task memory files at `.cursor/agent-memory/`. Add this
line to your `.gitignore`:

```
.cursor/agent-memory/
```

---

## Configuration

Open `agent-protocols/project-adapter.mdc` and fill in the placeholders marked
`FILL_IN`. This is the only file that needs project-specific content. Everything
else is generic and works as-is.

The minimum you need to fill in:

1. **Verify commands** — how to typecheck, lint, and run tests in your project.
2. **Test runner script path** — the path the protocol uses to run all gates at
   once (defaults to the included `scripts/verify.ts`).
3. **Project-specific security/convention checklist** — anything the red-team
   should always check for your stack (e.g. secret handling, URL validation,
   framework conventions).

See the comments inside `project-adapter.mdc` for guidance.

---

## Run Variants

All rules have `alwaysApply: false` — nothing runs automatically. Attach them
with `@` in the Cursor chat before sending your task.

Always attach both:
- `@.cursor/rules/agent-protocols/orchestrator.mdc`
- `@.cursor/rules/agent-protocols/project-adapter.mdc`

---

### Variant 1 — Composer 2.5 only
**Use for:** medium / medium-high complexity. Routine bug fixes, refactors,
feature slices, convention work. The bottleneck is care, not reasoning depth.

```
@.cursor/rules/agent-protocols/orchestrator.mdc
@.cursor/rules/agent-protocols/project-adapter.mdc

Run variant 1 (Composer 2.5 only).
Task: <your task>
Start at phase 01. Announce each persona switch.
Do not declare done until verify gates pass and the self-report is filled.
```

---

### Variant 2 — Composer 2.5 + Sonnet 4.6 (design) + Gemini 3.1 Pro (critic)
**Use for:** high complexity, low design ambiguity — you know roughly what
needs to be built but it's large, cross-cutting, security-sensitive, or
high-stakes. The design subagent and critic subagent are spawned automatically
at the right phases.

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

---

### Variant 3 — Sonnet 4.6 Plan Mode + Composer 2.5 Protocol (Phase 04+)
**Use for:** high complexity, high design ambiguity — you are not sure of the
right architecture, or there are multiple valid approaches with long-term
consequences. Sonnet 4.6 handles all planning phases with a human review gate
before a single line of code is written.

**Step 1:** Open Cursor in **Plan Mode** with Sonnet 4.6. State your task and
let it complete Phases 01-03 (intake, context grounding, design). Review and
approve the plan.

**Step 2:** Switch to Composer 2.5. Attach the protocol files and send:

```
@.cursor/rules/agent-protocols/orchestrator.mdc
@.cursor/rules/agent-protocols/project-adapter.mdc

Phases 01-03 are already complete via Plan Mode (see plan below).
Start at Phase 04 (Implement). Use the plan as the decision log — do not re-plan.
Create the working memory file from the plan content below, then implement.

[paste a link to the Sonnet 4.6 plan here, or paste the plan content directly]
```

This variant costs the same API tokens as Variant 2 but gives you a higher-quality
plan (Sonnet 4.6 also does context grounding) and a human review gate before
implementation begins.

---

## When to use which variant

| Complexity | Approach clear? | Use |
|-----------|----------------|-----|
| Medium | — | Variant 1 |
| Medium-high | Yes | Variant 1 |
| Medium-high | No | Variant 3 (Plan Mode) |
| High | Yes | Variant 2 |
| High | No | Variant 3 (Plan Mode) |

---

## Single-phase invocation

You can invoke any single phase directly without running the full pipeline:

```
@.cursor/rules/agent-protocols/05-red-team.mdc

Red-team only: review my uncommitted changes for auth/security regressions.
Do not implement fixes — list concrete bugs with file:line.
```

---

## How the pipeline works

```
01 Intake & Decompose  →  02 Context Grounding  →  03 Design & Tradeoffs
        ↓
04 Implement  →  05 Red-team  →  06 Verify
                                    ↓ fail
                              07 Reflect & Retry  →  (back to 04)
                                    ↓ iter 3
                              Re-plan or escalate critic subagent
                                    ↓ iter 5
                              Stop and surface blocker to user
```

- **Hard gate:** the model cannot declare "done" until verification gates pass
  AND the self-report is filled. No exceptions.
- **Retry cap:** 5 iterations. Mandatory re-plan/escalation checkpoint at
  iteration 3.
- **Working memory:** per-task file at `.cursor/agent-memory/<task-slug>.md`
  offloads durable state from the context window to prevent decision drift.

---

## Verify script

The `scripts/verify.ts` script auto-detects your package manager (pnpm → yarn →
npm) and runs the three gates in sequence, printing a structured pass/fail
report.

Run it directly at any time:

```bash
# Check all gates
npx tsx .cursor/rules/agent-protocols/scripts/verify.ts

# Check which files changed since HEAD (for working-memory drift detection)
npx tsx .cursor/rules/agent-protocols/scripts/verify.ts drift
```

The gate commands it runs are configured in `project-adapter.mdc`. If your
project uses different command names for typecheck/lint/test, update them there.

---

## Maintaining and extending

- **New failure mode observed** → add a row to `failure-modes.md`.
- **Edit a phase** → edit the relevant `0X-*.mdc`. Keep generic reasoning logic
  in the English core files; keep project specifics only in `project-adapter.mdc`.
- **Change the retry cap** → update the cap value in both `orchestrator.mdc` and
  `07-reflect-retry.mdc`.
- **Add a new protocol file** → add it to the file map in `README.md` inside the
  `agent-protocols/` folder.
- **Gate commands changed** → update `project-adapter.mdc` and
  `scripts/verify.ts` (`GATES` array).

---

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to
propose changes, and the "Maintaining and extending" section above for where
each kind of change belongs.

---

## License

Released under the [MIT License](LICENSE).
