import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornTypescriptConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/consistent-tuple-labels': [ERROR],
    'unicorn/no-non-function-verb-prefix': [ERROR, {
      ignore: [],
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
    'unicorn/prefer-type-literal-last': [ERROR],
  },
}
