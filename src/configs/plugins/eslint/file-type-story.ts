import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintStoryConfig: FixedLinterConfig = {
  rules: {
    // OFF as story args are literal values
    'no-magic-numbers': [OFF],
    'no-restricted-exports': [ERROR, {
      restrictDefaultExports: {
        defaultFrom: true,
        // Configured value, as a story file describes its component in the default export
        direct: false,
        named: true,
        namedFrom: true,
        namespaceFrom: true,
      },
      restrictedNamedExports: [],
    }],
  },
}
