import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornNestjsConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/name-replacements': [ERROR, {
      /**
       * Default here: https://github.com/sindresorhus/eslint-plugin-unicorn/blob/28e7498ad06679bb92343db53bb40a7b5ba2990a/rules/shared/abbreviations.js#L230
       * Configured value, as NestJS imposes those option names
       */
      allowList: {
        ignoreEnvFile: true,
      },
      // Configured value
      checkDefaultAndNamespaceImports: true,
      checkFilenames: true,
      // Configured value
      checkProperties: true,
      // Configured value, as NestJS names its decorators, such as `Param`, `Req` or `Res`
      checkShorthandImports: false,
      // Configured value
      checkShorthandProperties: true,
      checkVariables: true,
      extendDefaultAllowList: true,
      extendDefaultReplacements: true,
      ignore: [],
      // Default here: https://github.com/sindresorhus/eslint-plugin-unicorn/blob/28e7498ad06679bb92343db53bb40a7b5ba2990a/rules/shared/abbreviations.js#L3
      replacements: {},
    }],
  },
}
