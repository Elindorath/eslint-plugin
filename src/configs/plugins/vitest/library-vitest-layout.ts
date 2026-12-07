import vitestPlugin from '@vitest/eslint-plugin'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const vitestLayoutConfig: FixedLinterConfig = {
  plugins: {
    vitest: vitestPlugin,
  },

  rules: {
    'vitest/padding-around-after-all-blocks': [ERROR],
    'vitest/padding-around-after-each-blocks': [ERROR],
    'vitest/padding-around-all': [ERROR],
    'vitest/padding-around-before-all-blocks': [ERROR],
    'vitest/padding-around-before-each-blocks': [ERROR],
    'vitest/padding-around-describe-blocks': [ERROR],
    'vitest/padding-around-expect-groups': [ERROR],
    'vitest/padding-around-test-blocks': [ERROR],
    'vitest/prefer-todo': [ERROR],
  },
}
