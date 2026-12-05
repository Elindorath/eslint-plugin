import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornJavascriptLayoutConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/empty-brace-spaces': [ERROR],
    'unicorn/no-leading-empty-lines': [ERROR],
    'unicorn/require-spread-parentheses': [ERROR],
    'unicorn/switch-case-braces': [ERROR, 'always'],
    'unicorn/switch-case-break-position': [ERROR],
  },
}
