import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintEslintPluginEntrypointConfig: FixedLinterConfig = {
  rules: {
    'no-restricted-exports': [ERROR, {
      restrictDefaultExports: {
        defaultFrom: true,
        // Configured value, as ESLint reads a plugin from its default export
        direct: false,
        named: true,
        namedFrom: true,
        namespaceFrom: true,
      },
      restrictedNamedExports: [],
    }],
  },
}
