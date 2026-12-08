import importPlugin from 'eslint-plugin-import-x'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const importDeclarationConfig: FixedLinterConfig = {
  plugins: {
    'import-x': importPlugin,
  },

  rules: {
    // OFF as a declaration file can declare globals or ambient modules without being a module itself
    'import-x/unambiguous': [OFF],
  },
}
