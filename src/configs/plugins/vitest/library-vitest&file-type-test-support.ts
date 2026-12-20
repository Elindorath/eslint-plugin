import vitestPlugin from '@vitest/eslint-plugin'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const vitestTestSupportConfig: FixedLinterConfig = {
  plugins: {
    vitest: vitestPlugin,
  },

  rules: {
    // OFF as Vitest runs a setup file before the imports of each test file, where a hook would run too late
    'vitest/require-hook': [OFF],
  },
}
