import canonicalPlugin from 'eslint-plugin-canonical'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const canonicalStoryConfig: FixedLinterConfig = {
  plugins: {
    canonical: canonicalPlugin,
  },

  rules: {
    // OFF as a story file is named after its component, and exports its meta
    'canonical/filename-match-exported': [OFF],
  },
}
