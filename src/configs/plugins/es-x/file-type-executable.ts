import esXPlugin from 'eslint-plugin-es-x'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const esXExecutableConfig: FixedLinterConfig = {
  plugins: {
    'es-x': esXPlugin,
  },

  rules: {
    // OFF as an executable is run, never imported: its top-level await delays no importer
    'es-x/no-top-level-await': [OFF],
  },
}
