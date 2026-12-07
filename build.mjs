// The runtime theme (`loadPlugins`): its CSS and a `plugin.json` without a module, in `KABINET_PLUGIN_DIR`.
// The file's URL carries a version (no stale cache) and the manifest its SRI hash, as a code plugin's build does.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const outDir = resolve(process.env.KABINET_PLUGIN_DIR ?? 'dist/plugin')
const css = readFileSync(new URL('src/theme.css', import.meta.url))
const hash = (algorithm, encoding) => createHash(algorithm).update(css).digest(encoding)

mkdirSync(outDir, { recursive: true })
writeFileSync(join(outDir, 'theme.css'), css)
const manifest = {
  name: 'ledger',
  label: 'Ledger',
  styles: [{ file: `theme.css?v=${hash('sha256', 'hex').slice(0, 12)}`, integrity: `sha384-${hash('sha384', 'base64')}` }],
}
writeFileSync(join(outDir, 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n')
