# Usage

```sh
npm install
npm run dev   # http://127.0.0.1:5173/#/uikit?story=all-agent
```

Stories are addressed by id in the hash query, e.g. `#/uikit?story=all-agent`.
`all-<group>` shows every behavior of one group on one page; `all` shows the
whole catalog.

Acceptance of a spec change:

```sh
t27b test specs/t27f/ui_kit_home.t27 --check   # structural + width checks
npm test                                        # generator tests
```
