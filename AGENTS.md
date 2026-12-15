# AGENTS.md — operating law for t27-ui-kit

- The `.t27` specs under `specs/` are the single source of truth.
- Generated files (`public/widgets/`, `src/**/*.gen.ts`) are outputs: change
  the spec, regenerate, commit both.
- Never hand-write a component the Kit already provides; extend the spec.
- Never introduce raw colour/size literals outside the token specs.
- Report numbers (widths, node counts, overflow counts), not adjectives.
- Owner GO is required for publish, push, merge and deletes.
