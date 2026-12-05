import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsJsxConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    'sonarjs/links-identical-texts-different-targets': [ERROR],
    'sonarjs/no-table-as-layout': [ERROR],
    'sonarjs/object-alt-content': [ERROR],
    'sonarjs/table-header': [ERROR],
    'sonarjs/table-header-reference': [ERROR],
  },
}
