import { fixupPluginRules } from '@eslint/compat'
import filenamesSimplePlugin from 'eslint-plugin-filenames-simple'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { FixupPluginDefinition } from '@eslint/compat'


export const filenamesJavascriptConfig: FixedLinterConfig = {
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
    'filenames-simple/extension': [ERROR],
    // OFF as it judges a filename by how many names the file exports, not by what the file is about
    'filenames-simple/named-export': [OFF, 'always'],
    // OFF as it checks the same as the 'unicorn/filename-case' rule
    'filenames-simple/naming-convention': [OFF, {
      excepts: ['index'],
      // Configured value
      rule: 'camelCase',
    }],
    'filenames-simple/no-index': [ERROR],
    // OFF as it is too restrictive and/or lack configuration to be smart enough
    'filenames-simple/pluralize': [OFF, {
      // Configured value
      file: 'singular',
      // Configured value
      parentDir: 'plural',
    }],
    'filenames-simple/typescript-module-declaration': [ERROR],
  },

  settings: {
    'filenames-simple': {
      // Configured value, as TypeScript also compiles `.cts` and `.mts` files
      allowedExtensions: ['.js', '.cjs', '.mjs', '.jsx', '.d.ts', '.ts', '.cts', '.mts', '.tsx', '.vue'],
    },
  },
}
