import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'
import { tableColumnsOption } from './library-drizzle.ts'
import { ruleMetaOption, testCaseOption } from './library-eslint-plugin.ts'


const [, ...objectOptions] = getRuleConfig('perfectionist/sort-objects', perfectionistJavascriptConfig)

export const perfectionistDrizzleEslintPluginConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // Each library puts its own configuration first: both are kept, as the merge keeps the last list only
    'perfectionist/sort-objects': [ERROR, tableColumnsOption, ruleMetaOption, testCaseOption, ...objectOptions],
  },
}
