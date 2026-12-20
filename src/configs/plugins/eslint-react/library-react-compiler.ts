import eslintReactPlugin from '@eslint-react/eslint-plugin'

import type { FixedLinterConfig } from '../../../types.ts'


export const eslintReactCompilerConfig: FixedLinterConfig = {
  plugins: {
    '@eslint-react': eslintReactPlugin,
  },

  settings: {
    'react-x': {
      // The compiler memoizes components and hooks: the rules about unstable references turn themselves off
      compilationMode: 'infer',
    },
  },
}
