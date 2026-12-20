import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornJsonConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    // OFF as the keys of a JSON file are named by the tool that reads it
    'unicorn/key-name-casing': [OFF],
    'unicorn/no-loss-of-precision': [ERROR],
  },
}
