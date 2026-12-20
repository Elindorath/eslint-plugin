import typescriptEslint from 'typescript-eslint'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { typescriptConfig } from './syntax-typescript.ts'


export const typescriptDeclarationConfig: FixedLinterConfig = {
  plugins: {
    '@typescript-eslint': typescriptEslint.plugin,
  },

  rules: {
    // Configured value, as a declaration file augments globals and modules, which only an interface can merge with
    '@typescript-eslint/consistent-type-definitions': [ERROR, 'interface'],
    '@typescript-eslint/triple-slash-reference': getRuleConfigOverride('@typescript-eslint/triple-slash-reference', typescriptConfig, {
      // Configured value, as a declaration file references the type packages it depends on
      types: 'prefer-import',
    }),
  },
}
