import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintTestConfig: FixedLinterConfig = {
  rules: {
    // OFF as test suites nest their callbacks, the test library's `max-nested-describe` rule bounding that depth
    'max-nested-callbacks': [OFF],
    // OFF as a `describe` callback holds one statement per test, and a test one per step of its scenario
    'max-statements': [OFF],
    // OFF as test data are literal values
    'no-magic-numbers': [OFF],
  },
}
