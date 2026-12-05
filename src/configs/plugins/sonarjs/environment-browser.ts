import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsBrowserConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    'sonarjs/link-with-target-blank': [ERROR],
  },
}
