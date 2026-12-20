import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintEslintPluginTestConfig: FixedLinterConfig = {
  rules: {
    // OFF as the code a rule test lints is written in strings, where template literals hold `${…}`
    'no-template-curly-in-string': [OFF],
  },
}
