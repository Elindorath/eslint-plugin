import eslintPluginPlugin from 'eslint-plugin-eslint-plugin'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintPluginTypescriptConfig: FixedLinterConfig = {
  plugins: {
    'eslint-plugin': eslintPluginPlugin,
  },

  rules: {
    // Throws without type information
    'eslint-plugin/no-property-in-node': [ERROR, {
      additionalNodeTypeFiles: [],
    }],
  },
}
