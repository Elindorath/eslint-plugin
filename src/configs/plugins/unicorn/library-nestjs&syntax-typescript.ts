import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornNestjsTypescriptConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/no-non-function-verb-prefix': [ERROR, {
      // Configured value, as NestJS names a DTO parameter after its class, such as `createUserDto`
      ignore: ['Dto$'],
      verbs: [
        'get',
        'set',
        'unset',
        'delete',
        'add',
        'remove',
        'destroy',
        'create',
      ],
    }],
  },
}
