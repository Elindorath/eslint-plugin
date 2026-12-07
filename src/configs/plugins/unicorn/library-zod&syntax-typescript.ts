import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornZodTypescriptConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/no-non-function-verb-prefix': [ERROR, {
      // Configured value, as `zod/consistent-schema-var-name` names every schema after `Schema`, such as `createCategorySchema`
      ignore: ['Schema$'],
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
