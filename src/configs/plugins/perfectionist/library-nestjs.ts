import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'

const TYPE_CHECK_GROUP = 'type-check'

const [, ...objectOptions] = getRuleConfig('perfectionist/sort-objects', perfectionistJavascriptConfig)


export const perfectionistNestjsConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    'perfectionist/sort-decorators': [ERROR, {
      // Configured value, in the order NestJS reads them: what it is, how it is reached, documented, then validated
      customGroups: [
        { groupName: 'declaration', elementNamePattern: '^(All|Catch|Controller|Delete|Get|Head|Injectable|Module|Options|Patch|Post|Put|Search|Sse)$' },
        { groupName: 'response', elementNamePattern: '^(Header|HttpCode|Redirect|Render|Version)$' },
        { groupName: 'metadata', elementNamePattern: '^SetMetadata$' },
        { groupName: 'guards', elementNamePattern: '^UseGuards$' },
        { groupName: 'interceptors', elementNamePattern: '^UseInterceptors$' },
        { groupName: 'pipes', elementNamePattern: '^UsePipes$' },
        { groupName: 'filters', elementNamePattern: '^UseFilters$' },
        { groupName: 'documentation', elementNamePattern: '^Api' },
        { groupName: 'transformation', elementNamePattern: '^(Exclude|Expose|Transform|Type)$' },
        { groupName: 'presence', elementNamePattern: '^(Allow|IsDefined|IsEmpty|IsNotEmpty|IsOptional|ValidateIf)$' },
        { groupName: TYPE_CHECK_GROUP, elementNamePattern: '^Is' },
      ],
      // Configured value
      groups: [
        'declaration',
        'response',
        'metadata',
        'guards',
        'interceptors',
        'pipes',
        'filters',
        'documentation',
        'transformation',
        'presence',
        TYPE_CHECK_GROUP,
        'unknown',
      ],
      newlinesBetween: 'ignore',
      newlinesInside: 'newlinesBetween',
      sortOnAccessors: true,
      sortOnClasses: true,
      sortOnMethods: true,
      sortOnParameters: true,
      sortOnProperties: true,
    }],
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
