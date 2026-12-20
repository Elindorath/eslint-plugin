import jsoncPlugin from 'eslint-plugin-jsonc'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const jsonPackageJsonConfig: FixedLinterConfig = {
  plugins: {
    jsonc: jsoncPlugin,
  },

  rules: {
    // OFF as package.json properties follow a conventional order rather than an alphabetical one
    'jsonc/sort-keys': [OFF],
  },
}
