# @kabinet/theme-ledger

Ledger, a paper-and-ink theme for the [kabinet](https://kabinethq.com) panel: warm paper surfaces, ink rules
instead of shadows, serif headings, small-caps labels, monospaced figures in tables, square corners and a denser
table. Light and dark, system fonts only, no JavaScript. It is also the example theme: copy `src/theme.css` to
start your own.

## Install at runtime

The theme is plain CSS, so it needs no rebuild of the panel and no Vue version to match. The panel loads only
the chosen theme's file (with its SRI hash), so an unused theme costs nothing. With Laravel:

```sh
php artisan kabinet:plugin install @kabinet/theme-ledger
```

Elsewhere, build it into the panel's plugins folder:

```sh
KABINET_PLUGIN_DIR=/path/to/panel/public/plugins/ledger node build.mjs
```

This writes `theme.css` and a `plugin.json` (`name`, `label` and the file with its `integrity`) there. Add
`"ledger/"` to the panel's `plugins.json` and load it with `createKabinet({ plugins: await loadPlugins('/plugins/plugins.json') })`.

Or, in a panel built with it: `createKabinet({ themes: [{ name: 'ledger', label: 'Ledger', styles: [{ href }] }] })`,
with `href` the URL of `@kabinet/theme-ledger/theme.css` (for example Vite's `?url` import).

## Select it

- The backend names it: bootstrap `theme.name = "ledger"` (Laravel: `config('kabinet.theme.name')`), and every
  user sees it.
- Or lets users pick: with `theme.picker`, the user's menu lists **Theme**: Default and Ledger. The choice stays in
  the browser.

## Cascade

The rules sit in `@layer panel.theme`, after the panel's layers, so they beat the panel and lose to the app's
unlayered CSS: an app's own `--panel-accent` wins over Ledger's. To tune Ledger alone, select
`:root[data-kabinet-theme='ledger']`. It relies only on the panel's
[theming contract](https://kabinethq.com/guide/frontend#themes).

## License

MIT
