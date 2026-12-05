import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const perfectionistJsxConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // TODO: Might clash with the react/jsx-sort-props rule
    'perfectionist/sort-jsx-props': [ERROR, {
      // TODO: needs to be defined
      customGroups: [],
      groups: [
        'prop',
        'shorthand-prop',
        'unknown',
      ],
      newlinesBetween: 'ignore',
      newlinesInside: 'newlinesBetween',
      useConfigurationIf: {},
    }],
  },
}
