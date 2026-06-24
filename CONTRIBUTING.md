# Contributing

Thanks for your interest in improving the Agent Reasoning Protocols.

## Ways to contribute

- **Report a failure mode** — open an issue describing a cheap-model mistake the
  pipeline failed to catch, ideally with a minimal repro prompt.
- **Improve a phase** — edit the relevant `agent-protocols/0X-*.mdc`. Keep
  generic reasoning logic in the English core files; keep project-specific
  details only in `project-adapter.mdc`.
- **Add a new protocol file** — also add it to the file map in
  `agent-protocols/README.md`.
- **Docs and examples** — clarifications, fixes, and new usage examples are all
  welcome.

## Pull request guidelines

1. Keep changes focused and minimally scoped.
2. Update the relevant docs (`README.md`, `agent-protocols/README.md`) when you
   change behavior or add files.
3. If you change a gate command, update both `project-adapter.mdc` and
   `scripts/verify.ts` (`GATES` array).
4. If you change the retry cap, update both `orchestrator.mdc` and
   `07-reflect-retry.mdc`.
5. Write a clear PR description explaining the motivation and the change.

## License

By contributing, you agree that your contributions will be licensed under the
[MIT License](LICENSE).
