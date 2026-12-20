import vitestPlugin from '@vitest/eslint-plugin'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { vitestConfig } from './library-vitest.ts'


export const vitestNestjsConfig: FixedLinterConfig = {
  plugins: {
    vitest: vitestPlugin,
  },

  rules: {
    'vitest/consistent-test-filename': getRuleConfigOverride('vitest/consistent-test-filename', vitestConfig, {
      // Configured value, as the NestJS CLI names test files `*.spec.ts`
      pattern: String.raw`.*\.spec\.[tj]sx?$`,
    }),
  },
}
