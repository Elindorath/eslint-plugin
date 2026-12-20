import unicornPlugin from 'eslint-plugin-unicorn'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornEntrypointConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    // OFF as an entrypoint gathers what its package exposes
    'unicorn/no-barrel-files': [OFF],
  },
}
