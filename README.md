# @kabinet/theme-ledger

Ledger: a paper-and-ink theme for the kabinet panel. Warm paper surfaces, ink rules instead of shadows, serif
headings, small-caps labels, monospaced figures in tables, square corners and a denser table; floating menus and
dialogs cast a hard print shadow. Light and dark both, system fonts only, no JavaScript.

It is also the example theme: copy `src/theme.css` to start your own.

**Why a styles-only runtime plugin.** It is plain CSS, so it needs no build of the panel and no Vue version to match;
the panel loads only the chosen theme's file (with its SRI hash) and drops it on Default, so an unused theme costs
nothing and nothing has to be scoped. Picking, persistence and the backend's say are the panel's own (`themes.ts`).

## Install at runtime

```bash
KABINET_PLUGIN_DIR=/path/to/panel/public/plugins/ledger pnpm --filter @kabinet/theme-ledger build
```

It writes `theme.css` and a `plugin.json` without a module there:
`{ "name": "ledger", "label": "Ledger", "styles": [{ "file": "theme.css?v=…", "integrity": "sha384-…" }] }`.
Add `"ledger/"` to the panel's `plugins.json`, which `loadPlugins` reads. The demo (`js/demo`, `pnpm plugins`) does
this.

In a panel built with it instead: `createKabinet({ themes: [{ name: 'ledger', label: 'Ledger', styles: [{ href }] }] })`
with `href` the URL of `@kabinet/theme-ledger/theme.css` (for example Vite's `?url` import).

## Select it

- The backend names it: bootstrap `theme.name = "ledger"`, and every user sees it.
- Or lets users pick: with `theme.picker`, the user's menu (the avatar at the right of the header) lists **Theme**:
  Default and Ledger. The choice stays in the browser and comes back on the next load before the panel mounts.

## Cascade

The rules sit in `@layer panel.theme`, after the panel's layers, so they beat the panel and lose to an app's
unlayered CSS: an app's own `--panel-accent` (the demo's teal) wins over Ledger's green. To tune Ledger alone, select
`:root[data-kabinet-theme='ledger']`. It relies only on the panel's [theming contract](https://kabinethq.com/guide/frontend#themes).
