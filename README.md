# t27-ui-kit

The T27 UI Kit as a standalone repository: design system specs (SSOT), the
generated widget set, the live story viewer and the generators that keep them
in sync.

- **SSOT:** `specs/` — `.t27` specs. `specs/t27f/` holds the visual factory
  (`ui_kit.t27`, `vf_storybook.t27`, `vf_layout.t27`, `vf_meaning.t27`,
  `visual_factory_contract.t27`, dust/theme specs); `specs/<area>/` holds the
  product specs (widgets, site, course, ...).
- **Generated:** `public/widgets/` — never edit by hand; regenerate from specs.
- **Runtime:** `src/` — the Kit runtime (tokens, metal, chat, agent kit,
  particles loader) and the live story viewer `src/pages/UIKit.tsx`.
- **Generators:** `scripts/` — `widget-pages-from-spec.mjs`,
  `widgets-from-specs.mjs`, `bundle-dust-factory.mjs`,
  `bundle-particles-gl.mjs`, `agent-kit-from-spec.mjs` and their tests.

## Quick start

```sh
npm install
npm run dev        # story viewer at http://127.0.0.1:5173/#/uikit
npm test           # generator + spec tests
npm run typecheck
```

## Rules

1. Specs are the source of truth. A change that cannot be expressed in a
   `.t27` spec does not belong in this repository.
2. Generated output is never edited by hand — run the generator and commit
   both the spec and the generated files.
3. No raw colours, sizes or coordinates outside the Kit tokens; the story
   catalog and `vf_layout` are the acceptance gates.
4. `t27b test <spec>.t27 --check` is the acceptance command. If `t27b` is not
   built yet, say so explicitly (`t27b test: NOT RUN (no build)`) instead of
   claiming a pass.

## Used by `t27-apps-factory`

Interactive controls (`controls.css`, tokens, marks, letter outlines) are consumed unchanged by [`Trinity-S-AI-DNA/t27-apps-factory`](https://github.com/Trinity-S-AI-DNA/t27-apps-factory) (`specs/factory_core.t27`).

Related repos: [`t27`](https://github.com/Trinity-S-AI-DNA/t27) · [`t27-particle-emitter`](https://github.com/Trinity-S-AI-DNA/t27-particle-emitter) · [`t27-ecsm-core`](https://github.com/Trinity-S-AI-DNA/t27-ecsm-core) · [`t27-agents-harness`](https://github.com/Trinity-S-AI-DNA/t27-agents-harness) · [`t27os-ladder`](https://github.com/Trinity-S-AI-DNA/t27os-ladder)

## License

Apache-2.0. See `LICENSE`.
