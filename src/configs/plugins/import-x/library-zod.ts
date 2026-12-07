import importPlugin from 'eslint-plugin-import-x'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const importZodConfig: FixedLinterConfig = {
  plugins: {
    'import-x': importPlugin,
  },

  rules: {
    'import-x/no-namespace': [ERROR, {
      // Configured value, as `zod/consistent-import` asks for a namespace import
      ignore: ['zod'],
    }],
  },
}
