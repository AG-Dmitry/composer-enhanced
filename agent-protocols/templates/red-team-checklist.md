<!--
Completed by the Critic persona in phase 5. Goal: prove the implementation wrong.
"Looks fine" is not allowed - give each item a concrete verdict after reading the code.
-->

# Red-team checklist

For each item: state what you checked and the verdict (OK / bug found / N/A).

## Requirements

- [ ] Each phase-1 success criterion is literally satisfied by the code.
- [ ] No requirement quietly dropped or reinterpreted.

## Logic

- [ ] Conditions and operators correct (no inverted/`&&` vs `||` mistakes).
- [ ] No off-by-one / boundary errors (0, 1, last, max).
- [ ] Correct variables used (no copy-paste leftovers).

## Inputs & data

- [ ] Null / undefined / empty / missing inputs handled.
- [ ] External data validated at the boundary (types/shape).
- [ ] Return shapes match what callers expect.

## Async & lifecycle

- [ ] Promises awaited; rejection paths handled.
- [ ] No races / ordering assumptions.
- [ ] Subscriptions, timers, and listeners have cleanup/teardown.

## Errors

- [ ] Failures are surfaced, not silently swallowed.
- [ ] Error messages do not leak sensitive data.

## Regressions

- [ ] Call sites of changed code reviewed for breakage.
- [ ] Existing tests still relevant and passing.

## Completeness

- [ ] No stub / hardcode / TODO presented as finished.
- [ ] Diff is minimal — nothing unrelated changed.

## Project-specific (see project-adapter.mdc)

<!-- Replace the lines below with your project's security/convention checklist from project-adapter.mdc -->
- [ ] FILL_IN_PROJECT_GATE_1
- [ ] FILL_IN_PROJECT_GATE_2
- [ ] FILL_IN_PROJECT_GATE_3

## Verdict

- Confirmed bugs (file:line + fix):
- False alarms (why dismissed):
