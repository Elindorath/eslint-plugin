/* eslint-disable canonical/filename-match-exported -- knip reads its configuration from this filename */

import type { KnipConfig } from 'knip'


const knipConfig: KnipConfig = {
  /**
   * Run by hand: `generate-index` writes the indexes of `src`, `generate-postgresql-dictionary` the
   * PostgreSQL dictionary of cspell, `list-rules` prints every rule name
   */
  entry: ['scripts/generate-index.ts', 'scripts/generate-postgresql-dictionary.ts', 'scripts/list-rules.ts'],
  // Loaded through `libReplacement` by TypeScript, never imported
  ignoreDependencies: ['better-typescript-lib'],
}

// eslint-disable-next-line no-restricted-exports -- Required by knip
export default knipConfig

/* eslint-enable */
