import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornJavascriptLayoutConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/empty-brace-spaces': [ERROR],
    // OFF as the `maxBOF` option of the '@stylistic/no-multiple-empty-lines' rule checks the same lines
    'unicorn/no-leading-empty-lines': [OFF],
    'unicorn/require-spread-parentheses': [ERROR],
    'unicorn/switch-case-braces': [ERROR, 'always'],
    'unicorn/switch-case-break-position': [ERROR],
  },
}
