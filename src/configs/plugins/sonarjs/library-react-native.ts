import sonarJsPlugin from 'eslint-plugin-sonarjs'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { sonarJsJavascriptConfig } from './language-javascript.ts'


const NO_DUPLICATE_STRING_RULE = 'sonarjs/no-duplicate-string'

export const sonarJsReactNativeConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    [NO_DUPLICATE_STRING_RULE]: getRuleConfigOverride(NO_DUPLICATE_STRING_RULE, sonarJsJavascriptConfig, {
      // Configured value, with the flex layout keywords of style sheets, whose repetitions are independent layout choices
      ignoreStrings: 'application/json,column-reverse,flex-start,row-reverse,space-around,space-between,space-evenly,wrap-reverse',
    }),
  },
}
