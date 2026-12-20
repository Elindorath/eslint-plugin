import stylisticPlugin from '@stylistic/eslint-plugin'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { stylisticJavascriptLayoutConfig } from './language-javascript-layout.ts'


export const stylisticTypescriptLayoutConfig: FixedLinterConfig = {
  plugins: {
    '@stylistic': stylisticPlugin,
  },

  rules: {
    '@stylistic/lines-around-comment': getRuleConfigOverride('@stylistic/lines-around-comment', stylisticJavascriptLayoutConfig, {
      // Configured value
      allowEnumEnd: false,
      // Configured value
      allowEnumStart: true,
      // Configured value
      allowInterfaceEnd: false,
      // Configured value
      allowInterfaceStart: true,
      // Configured value
      allowModuleEnd: false,
      // Configured value
      allowModuleStart: true,
      // Configured value
      allowTypeEnd: false,
      // Configured value
      allowTypeStart: true,
    }),
    '@stylistic/member-delimiter-style': [ERROR, {
      multiline: {
        delimiter: 'semi',
        requireLast: true,
      },
      multilineDetection: 'brackets',
      overrides: {},
      singleline: {
        delimiter: 'semi',
        // Configured value
        requireLast: true,
      },
    }],
    '@stylistic/type-annotation-spacing': [ERROR, {
      after: true,
      before: false,
      overrides: {},
    }],
    '@stylistic/type-generic-spacing': [ERROR, {
      after: false,
      before: false,
    }],
    '@stylistic/type-named-tuple-spacing': [ERROR],
  },
}
