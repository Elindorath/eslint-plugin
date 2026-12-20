import typescriptEslint from 'typescript-eslint'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const typescriptTestConfig: FixedLinterConfig = {
  plugins: {
    '@typescript-eslint': typescriptEslint.plugin,
  },

  rules: {
    // OFF as a class declared in a test stands in for one a framework calls, such as a controller, and needs no state
    '@typescript-eslint/class-methods-use-this': [OFF],
    // OFF as test data are literal values
    '@typescript-eslint/no-magic-numbers': [OFF],
  },
}
