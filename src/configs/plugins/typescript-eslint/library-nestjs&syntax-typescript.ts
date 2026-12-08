import typescriptEslint from 'typescript-eslint'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { typescriptConfig } from './syntax-typescript.ts'


export const typescriptNestjsConfig: FixedLinterConfig = {
  plugins: {
    '@typescript-eslint': typescriptEslint.plugin,
  },

  rules: {
    '@typescript-eslint/no-extraneous-class': [ERROR, {
      allowConstructorOnly: false,
      allowEmpty: false,
      allowStaticOnly: false,
      // Configured value, as a NestJS module is an empty class carrying `@Module`
      allowWithDecorator: true,
    }],
    '@typescript-eslint/no-shadow': getRuleConfigOverride('@typescript-eslint/no-shadow', typescriptConfig, {
      // Configured value, with the NestJS decorators and Express types that share a global's name
      allow: [
        'Body',
        'Headers',
        'Request',
        'Response',
      ],
    }),
    '@typescript-eslint/parameter-properties': [ERROR, {
      allow: [],
      // Configured value, as NestJS injects dependencies through constructor parameters
      prefer: 'parameter-property',
    }],
  },
}
