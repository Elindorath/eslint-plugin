import canonicalPlugin from 'eslint-plugin-canonical'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const canonicalEntrypointConfig: FixedLinterConfig = {
  plugins: {
    canonical: canonicalPlugin,
  },

  rules: {
    // OFF as an entrypoint is named after its role, `index`, rather than after what it exports
    'canonical/filename-match-exported': [OFF],
  },
}
