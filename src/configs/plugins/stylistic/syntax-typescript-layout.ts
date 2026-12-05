import stylisticPlugin from '@stylistic/eslint-plugin'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const stylisticTypescriptLayoutConfig: FixedLinterConfig = {
  plugins: {
    '@stylistic': stylisticPlugin,
  },

  rules: {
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
