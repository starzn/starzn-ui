# Domain Docs

This repository uses a single-context layout: `CONTEXT.md` at the root and ADRs in `docs/adr/`.

## Before exploring, read these

- Read the root `CONTEXT.md` for domain terms and boundaries.
- Read ADRs in `docs/adr/` that touch the area you are about to work in.

If these files do not exist, proceed silently. Do not flag their absence or propose creating them upfront. The `/domain-modeling` skill creates them lazily when terms or decisions are resolved.

## File structure

```text
/
├── CONTEXT.md
└── docs/
    └── adr/
        └── 0001-<decision>.md
```

## Use the glossary's vocabulary

When naming a domain concept in an issue, proposal, hypothesis, or test, use the term defined in `CONTEXT.md`. Follow the glossary's preferred terms and avoided synonyms.

If a concept is missing, check whether the project already has a term for it; note real gaps for `/domain-modeling`.

## Flag ADR conflicts

If a proposal contradicts an existing ADR, identify the ADR and explain why the decision should be reconsidered instead of silently overriding it.
