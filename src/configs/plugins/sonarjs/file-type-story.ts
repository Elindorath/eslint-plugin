import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsStoryConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    // OFF as stories repeat their args
    'sonarjs/no-duplicate-string': [OFF],
  },
}
