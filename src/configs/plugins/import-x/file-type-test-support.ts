import importPlugin from 'eslint-plugin-import-x'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { importJavascriptConfig } from './language-javascript.ts'


export const importTestSupportConfig: FixedLinterConfig = {
  plugins: {
    'import-x': importPlugin,
  },

  rules: {
    'import-x/no-extraneous-dependencies': getRuleConfigOverride('import-x/no-extraneous-dependencies', importJavascriptConfig, {
      // Configured value, as test support files import their tooling from the devDependencies
      devDependencies: true,
    }),
  },
}
