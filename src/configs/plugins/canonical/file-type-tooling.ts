import canonicalPlugin from 'eslint-plugin-canonical'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const canonicalToolingConfig: FixedLinterConfig = {
  plugins: {
    canonical: canonicalPlugin,
  },

  rules: {
    // OFF as a tool imposes the name of its configuration file
    'canonical/filename-match-exported': [OFF],
  },
}
