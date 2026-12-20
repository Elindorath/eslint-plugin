import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintTypescriptConfig: FixedLinterConfig = {
  rules: {
    'no-void': [ERROR, {
      // Configured value, as the 'sonarjs/void-use' rule allows it only on promises, to leave them on purpose
      allowAsStatement: true,
    }],
  },
}
