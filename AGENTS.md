# Starzn UI

## Development

Read `README.md` for setup, public APIs, styling boundaries, and verification commands. Use pnpm and keep generated packages, consumer installations, and browser artifacts out of Git.

For component changes, run formatting/lint, type checking, and the library and playground builds. Verify interactions with the browser tests. Changes to exports, declarations, CSS delivery, or runtime dependencies also require `pnpm verify:package` and `pnpm test:consumers`.

The package is currently private and unpublished. Publishing and Git commits or pushes require an explicit user request.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues for `starzn/starzn-ui`. Before reading or writing tickets, read `docs/agents/issue-tracker.md`.

### Triage labels

Use the five default triage labels. Before triaging issues, read `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `CONTEXT.md` and `docs/adr/`. Before exploring the codebase, read `docs/agents/domain.md`.
