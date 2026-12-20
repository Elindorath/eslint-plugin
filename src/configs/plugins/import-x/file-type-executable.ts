import importPlugin from 'eslint-plugin-import-x'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const importExecutableConfig: FixedLinterConfig = {
  plugins: {
    'import-x': importPlugin,
  },

  rules: {
    // OFF as an executable sets up its environment by importing modules for their side effects
    'import-x/no-unassigned-import': [OFF],
  },
}
