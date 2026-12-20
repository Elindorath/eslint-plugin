import canonicalPlugin from 'eslint-plugin-canonical'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const canonicalReactConfig: FixedLinterConfig = {
  plugins: {
    canonical: canonicalPlugin,
  },

  rules: {
    // OFF as it reports every named import rendered under a ternary, primitives included; code splitting is decided per route
    'canonical/prefer-react-lazy': [OFF],
    // OFF as React has no `useMount`, and an effect run once may return its cleanup
    'canonical/prefer-use-mount': [OFF],
    'canonical/sort-react-dependencies': [ERROR, {
      order: 'asc',
    }],
  },
}
