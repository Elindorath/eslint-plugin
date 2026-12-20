import typescriptEslint from 'typescript-eslint'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { typescriptConfig } from './syntax-typescript.ts'


export const typescriptReactNativeConfig: FixedLinterConfig = {
  plugins: {
    '@typescript-eslint': typescriptEslint.plugin,
  },

  rules: {
    '@typescript-eslint/no-shadow': getRuleConfigOverride('@typescript-eslint/no-shadow', typescriptConfig, {
      // Configured value, with React Native's exports that share their name with a browser global
      allow: ['Clipboard', 'Image', 'Keyboard', 'StyleSheet', 'Text'],
    }),
  },
}
