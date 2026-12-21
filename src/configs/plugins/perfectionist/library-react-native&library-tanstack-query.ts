import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'
import { styleSheetOption } from './library-react-native.ts'
import { queryOptionsOption } from './library-tanstack-query.ts'


const [, ...objectOptions] = getRuleConfig('perfectionist/sort-objects', perfectionistJavascriptConfig)

export const perfectionistReactNativeTanstackQueryConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // Each library puts its own configuration first: both are kept, as the merge keeps the last list only
    'perfectionist/sort-objects': [ERROR, styleSheetOption, queryOptionsOption, ...objectOptions],
  },
}
