import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsReactTypescriptConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    'sonarjs/jsx-no-leaked-render': [ERROR],
    'sonarjs/prefer-read-only-props': [ERROR],
  },
}
