import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'

const [, ...objectOptions] = getRuleConfig('perfectionist/sort-objects', perfectionistJavascriptConfig)


export const perfectionistNestjsConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // The first configuration matching an object applies
    'perfectionist/sort-objects': [ERROR,
      {
        // Configured value
        customGroups: [
          { groupName: 'imports', elementNamePattern: '^imports$' },
          { groupName: 'exports', elementNamePattern: '^exports$' },
          { groupName: 'controllers', elementNamePattern: '^controllers$' },
          { groupName: 'providers', elementNamePattern: '^providers$' },
        ],
        // Configured value
        groups: ['imports', 'exports', 'controllers', 'providers'],
        ignoreCallbackDependenciesPatterns: [],
        newlinesBetween: 'ignore',
        newlinesInside: 'newlinesBetween',
        partitionByComputedKey: false,
        sortBy: 'name',
        styledComponents: true,
        // Configured value, as the metadata of a NestJS module
        useConfigurationIf: {
          callingFunctionNamePattern: '^Module$',
        },
        useExperimentalDependencyDetection: true,
      },
      ...objectOptions,
    ],
  },
}
