import nPlugin from 'eslint-plugin-n'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const nTestNodeConfig: FixedLinterConfig = {
  plugins: {
    n: nPlugin,
  },

  rules: {
    // OFF as tests read and write their fixtures synchronously
    'n/no-sync': [OFF],
  },
}
