import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsReactConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    'sonarjs/no-debounce-throttle-in-render': [ERROR],
    'sonarjs/no-hook-setter-in-body': [ERROR],
    'sonarjs/no-uniq-key': [ERROR],
    'sonarjs/no-useless-react-setstate': [ERROR],
  },
}
