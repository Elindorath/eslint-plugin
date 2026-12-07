import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornNestjsZodTypescriptConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/no-non-function-verb-prefix': [ERROR, {
      // Configured value, with the DTO parameters of NestJS and the schemas of zod
      ignore: ['Dto$', 'Schema$'],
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
