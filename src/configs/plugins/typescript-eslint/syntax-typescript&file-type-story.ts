import typescriptEslint from 'typescript-eslint'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const typescriptStoryConfig: FixedLinterConfig = {
  plugins: {
    '@typescript-eslint': typescriptEslint.plugin,
  },

  rules: {
    // OFF as story args are literal values
    '@typescript-eslint/no-magic-numbers': [OFF],
  },
}
