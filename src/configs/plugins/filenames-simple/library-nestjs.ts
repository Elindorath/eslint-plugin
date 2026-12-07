import { fixupPluginRules } from '@eslint/compat'
import filenamesSimplePlugin from 'eslint-plugin-filenames-simple'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { FixupPluginDefinition } from '@eslint/compat'


export const filenamesNestjsConfig: FixedLinterConfig = {
  plugins: {
    /**
     * TODO: remove the compatibility wrapper when plugin add support for ESLint v9
     * @see: https://github.com/epaew/eslint-plugin-filenames-simple/issues/705
     *
     * The plugin types its rules after ESLint v8, whose optional rule metadata also accept `undefined`
     */
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- See comment above
    'filenames-simple': fixupPluginRules(filenamesSimplePlugin as FixupPluginDefinition),
  },

  rules: {
    // OFF as NestJS names its files after what they declare, such as `users.controller.ts`
    'filenames-simple/named-export': [OFF],
  },
}
