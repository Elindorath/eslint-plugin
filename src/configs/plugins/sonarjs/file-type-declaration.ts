import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsDeclarationConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    // OFF as a declaration file is named after the module it describes
    'sonarjs/file-name-differ-from-class': [OFF],
  },
}
