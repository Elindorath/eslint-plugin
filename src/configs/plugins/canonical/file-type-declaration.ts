import canonicalPlugin from 'eslint-plugin-canonical'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const canonicalDeclarationConfig: FixedLinterConfig = {
  plugins: {
    canonical: canonicalPlugin,
  },

  rules: {
    // OFF as a declaration file is named after the module it describes
    'canonical/filename-match-exported': [OFF],
  },
}
