import unicornPlugin from 'eslint-plugin-unicorn'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornStoryConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    // OFF as a story shows the values a prop takes, its default among them
    'unicorn/no-unnecessary-default-arguments': [OFF],
  },
}
