import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig, getRuleConfigOverride } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'


const SORT_OBJECTS_RULE = 'perfectionist/sort-objects'

const [, ...objectOptions] = getRuleConfig(SORT_OBJECTS_RULE, perfectionistJavascriptConfig)

// Style sheets, at any depth: their keys name parts of the UI, never identifiers
const [, styleSheetOption] = getRuleConfigOverride(SORT_OBJECTS_RULE, perfectionistJavascriptConfig, {
  customGroups: [],
  groups: [['unknown', 'multiline-member'], 'method'],
  useConfigurationIf: {
    callingFunctionNamePattern: { pattern: String.raw`^StyleSheet\.create$`, scope: 'deep' },
  },
})

const perfectionistReactNativeConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // The first configuration matching an object applies
    [SORT_OBJECTS_RULE]: [ERROR, styleSheetOption, ...objectOptions],
  },
}

export {
  perfectionistReactNativeConfig,
  styleSheetOption,
}
