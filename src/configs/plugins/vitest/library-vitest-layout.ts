import vitestPlugin from '@vitest/eslint-plugin'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const vitestLayoutConfig: FixedLinterConfig = {
  plugins: {
    vitest: vitestPlugin,
  },

  rules: {
    // OFF as 'vitest/padding-around-all' covers it
    'vitest/padding-around-after-all-blocks': [OFF],
    // OFF as 'vitest/padding-around-all' covers it
    'vitest/padding-around-after-each-blocks': [OFF],
    'vitest/padding-around-all': [ERROR],
    // OFF as 'vitest/padding-around-all' covers it
    'vitest/padding-around-before-all-blocks': [OFF],
    // OFF as 'vitest/padding-around-all' covers it
    'vitest/padding-around-before-each-blocks': [OFF],
    // OFF as 'vitest/padding-around-all' covers it
    'vitest/padding-around-describe-blocks': [OFF],
    // OFF as 'vitest/padding-around-all' covers it
    'vitest/padding-around-expect-groups': [OFF],
    // OFF as 'vitest/padding-around-all' covers it
    'vitest/padding-around-test-blocks': [OFF],
    'vitest/prefer-todo': [ERROR],
  },
}
