import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornTestConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/max-nested-calls': [ERROR, {
      // Configured value, as assertions and matchers wrap the calls they check
      max: 5,
    }],
  },
}
