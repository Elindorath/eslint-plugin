import unicornPlugin from 'eslint-plugin-unicorn'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { unicornTypescriptConfig } from './syntax-typescript.ts'


export const unicornNestjsTypescriptConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/no-non-function-verb-prefix': getRuleConfigOverride('unicorn/no-non-function-verb-prefix', unicornTypescriptConfig, {
      // Configured value, as NestJS names a DTO parameter after its class, such as `createUserDto`
      ignore: ['Dto$'],
    }),
  },
}
