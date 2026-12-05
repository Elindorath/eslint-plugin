import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsTestTypescriptConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    'sonarjs/no-incompatible-assertion-types': [ERROR],
    'sonarjs/synchronous-exception-assertions': [ERROR],
  },
}
