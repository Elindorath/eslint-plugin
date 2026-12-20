import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'


const [, ...objectOptions] = getRuleConfig('perfectionist/sort-objects', perfectionistJavascriptConfig)

// The metadata of a rule, which `eslint-plugin/meta-property-ordering` orders
const ruleMetaOption = {
  type: 'unsorted',
  useConfigurationIf: {
    matchesAstSelector: 'Property[key.name="meta"] > ObjectExpression',
  },
}

// The test cases of a rule tester, which `eslint-plugin/test-case-property-ordering` orders
const testCaseOption = {
  type: 'unsorted',
  useConfigurationIf: {
    matchesAstSelector: 'Property[key.name=/^(valid|invalid)$/] > ArrayExpression > ObjectExpression',
  },
}

const perfectionistEslintPluginConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // The first configuration matching an object applies
    'perfectionist/sort-objects': [ERROR, ruleMetaOption, testCaseOption, ...objectOptions],
  },
}

export {
  perfectionistEslintPluginConfig,
  ruleMetaOption,
  testCaseOption,
}
