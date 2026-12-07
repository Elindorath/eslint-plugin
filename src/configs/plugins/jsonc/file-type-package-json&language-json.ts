import jsoncPlugin from 'eslint-plugin-jsonc'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const jsonPackageJsonConfig: FixedLinterConfig = {
  plugins: {
    jsonc: jsoncPlugin,
  },

  rules: {
    'jsonc/key-name-casing': [ERROR, {
      'camelCase': true,
      // Configured value as package.json keys include scoped package names, `<scope>:<name>` scripts and `exports` paths
      'ignores': [String.raw`^@[\w-]*/[\w-]+$`, String.raw`^\w+:\w+`, String.raw`^\.(/.*)?$`],
      // Configured value as package names are in kebab case
      'kebab-case': true,
      // eslint-disable-next-line @typescript-eslint/naming-convention -- Required by the rule
      'PascalCase': false,
      'SCREAMING_SNAKE_CASE': false,
      // eslint-disable-next-line @typescript-eslint/naming-convention -- Required by the rule
      'snake_case': false,
    }],
    // OFF as package.json properties follow a conventional order rather than an alphabetical one
    'jsonc/sort-keys': [OFF],
  },
}
