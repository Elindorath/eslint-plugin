import jestPlugin from 'eslint-plugin-jest'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const jestLayoutConfig: FixedLinterConfig = {
  plugins: {
    jest: jestPlugin,
  },

  rules: {
    // OFF as 'jest/padding-around-all' covers it
    'jest/padding-around-after-all-blocks': [OFF],
    // OFF as 'jest/padding-around-all' covers it
    'jest/padding-around-after-each-blocks': [OFF],
    'jest/padding-around-all': [ERROR],
    // OFF as 'jest/padding-around-all' covers it
    'jest/padding-around-before-all-blocks': [OFF],
    // OFF as 'jest/padding-around-all' covers it
    'jest/padding-around-before-each-blocks': [OFF],
    // OFF as 'jest/padding-around-all' covers it
    'jest/padding-around-describe-blocks': [OFF],
    // OFF as 'jest/padding-around-all' covers it
    'jest/padding-around-expect-groups': [OFF],
    // OFF as 'jest/padding-around-all' covers it
    'jest/padding-around-test-blocks': [OFF],
    'jest/prefer-todo': [ERROR],
  },
}
