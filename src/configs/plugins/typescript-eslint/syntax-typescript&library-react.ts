import { isPlainObject } from 'is-what'
import typescriptEslint from 'typescript-eslint'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { typescriptConfig } from './syntax-typescript.ts'


const [namingConventionSeverity, ...namingConventionOptions] = getRuleConfig('@typescript-eslint/naming-convention', typescriptConfig)

export const typescriptReactConfig: FixedLinterConfig = {
  // files: ['*.ts', '*.tsx', '*.mts', '*.cts'],

  plugins: {
    '@typescript-eslint': typescriptEslint.plugin,
  },

  rules: {
    // Components are named in PascalCase, whether held by a variable, a function or a parameter
    '@typescript-eslint/naming-convention': [namingConventionSeverity,
      ...namingConventionOptions.map((option) => {
        return (isPlainObject(option) && option.selector === 'variable')
          ? { ...option, format: ['camelCase', 'PascalCase', 'UPPER_CASE'] }
          : option
      }),

      {
        selector: 'function',
        format: ['camelCase', 'PascalCase'],
        leadingUnderscore: 'allow',
        trailingUnderscore: 'allow',
      },

      {
        selector: 'parameter',
        format: ['camelCase', 'PascalCase'],
        leadingUnderscore: 'allow',
        trailingUnderscore: 'allow',
      },
    ],
  },
}
