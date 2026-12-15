# Architecture

```
specs/t27f/            visual factory SSOT (ui_kit, vf_storybook, vf_layout, vf_meaning)
specs/<area>/          product specs (widgets, site, course, theme, ...)
public/widgets/        GENERATED widget pages + assets (do not edit)
src/lib/               Kit runtime: tokens, metal, chat, agent kit, particles
src/pages/UIKit.tsx    live story viewer (catalog of stories)
scripts/               generators (spec -> generated output) + their tests
```

Flow: a `.t27` spec changes -> generator runs -> generated output changes ->
the viewer shows the story -> `vf_layout` width checks (375/768/1280) gate the
change.

The dust/particle layer is not a separate engine: `src/lib/kitParticles.ts`
loads `kit-particles-gl` (the same stack the dust widgets use) and the contract
`public/widgets/dust/dust-ui-kit.contract.js` holds the knobs
(`BOOT_*`, `K_CLOUD_HOLD_MS`, `K_GATHER_MS`, `K_PARTICLE_SIZE_E4`, `K_SAMPLING`).
