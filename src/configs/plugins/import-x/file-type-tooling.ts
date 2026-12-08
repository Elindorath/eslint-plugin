import importPlugin from 'eslint-plugin-import-x'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { importJavascriptConfig } from './language-javascript.ts'


export const importToolingConfig: FixedLinterConfig = {
  plugins: {
    'import-x': importPlugin,
  },

  rules: {
    'import-x/no-anonymous-default-export': [ERROR, {
      allowAnonymousClass: false,
      allowAnonymousFunction: false,
      // Configured value, as a configuration can be a list of objects
      allowArray: true,
      allowArrowFunction: false,
      // Configured value, as a tool exposes a helper such as `defineConfig` to type its configuration
      allowCallExpression: true,
      allowLiteral: false,
      allowNew: false,
      // Configured value, as a configuration is an object
      allowObject: true,
    }],
    'import-x/no-extraneous-dependencies': getRuleConfigOverride('import-x/no-extraneous-dependencies', importJavascriptConfig, {
      // Configured value, as a tool and its configuration helpers are devDependencies
      devDependencies: true,
    }),
  },
}
