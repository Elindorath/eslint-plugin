import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornCssLayoutConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/indent': [ERROR, {
      // Configured value
      indent: 2,
      // Configured value
      tabWidth: 2,
    }],
  },
}
