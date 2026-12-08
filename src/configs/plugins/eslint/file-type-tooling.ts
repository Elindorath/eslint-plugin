import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintToolingConfig: FixedLinterConfig = {
  rules: {
    'no-restricted-exports': [ERROR, {
      restrictDefaultExports: {
        defaultFrom: true,
        // Configured value, as a tool reads its configuration from the default export
        direct: false,
        named: true,
        namedFrom: true,
        namespaceFrom: true,
      },
      restrictedNamedExports: [],
    }],
  },
}
