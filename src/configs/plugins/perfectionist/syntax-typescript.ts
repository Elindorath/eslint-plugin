import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


// Group names shared by the rules that sort type members
const OPTIONAL_MEMBER_GROUP = 'optional-member'
const REQUIRED_MEMBER_GROUP = 'required-member'

export const perfectionistTypescriptConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    'perfectionist/sort-enums': [ERROR, {
      // TODO: needs to be defined
      customGroups: [],
      groups: [
        'unknown',
      ],
      newlinesBetween: 'ignore',
      newlinesInside: 'newlinesBetween',
      // Configured value
      sortByValue: 'never',
      useConfigurationIf: {},
      useExperimentalDependencyDetection: true,
    }],
    // TODO: Might clash with the @typescript-eslint/adjacent-overload-signatures
    'perfectionist/sort-interfaces': [ERROR, {
      // TODO: needs to be defined
      customGroups: [],
      // Configured value
      groups: [
        REQUIRED_MEMBER_GROUP,
        OPTIONAL_MEMBER_GROUP,
        'unknown',
      ],
      newlinesBetween: 'ignore',
      newlinesInside: 'newlinesBetween',
      sortBy: 'name',
      useConfigurationIf: {},
    }],
    'perfectionist/sort-intersection-types': [ERROR, {
      // TODO: needs to be defined
      customGroups: [],
      groups: [],
      ignoreCallableTypes: true,
      newlinesBetween: 'ignore',
      newlinesInside: 'newlinesBetween',
      useConfigurationIf: {},
    }],
    // TODO: Might clash with the @typescript-eslint/adjacent-overload-signatures rule
    'perfectionist/sort-object-types': [ERROR, {
      // TODO: needs to be defined
      customGroups: [],
      // Configured value
      groups: [
        REQUIRED_MEMBER_GROUP,
        OPTIONAL_MEMBER_GROUP,
        'unknown',
      ],
      newlinesBetween: 'ignore',
      newlinesInside: 'newlinesBetween',
      sortBy: 'name',
      useConfigurationIf: {},
    }],
    'perfectionist/sort-union-types': [ERROR, {
      // TODO: needs to be defined
      customGroups: [],
      // TODO: needs to be refined
      groups: [
        'conditional',
        'function',
        'import',
        'intersection',
        'keyword',
        'literal',
        'operator',
        'named',
        'object',
        'tuple',
        'union',
        'nullish',
        'unknown',
      ],
      newlinesBetween: 'ignore',
      newlinesInside: 'newlinesBetween',
      useConfigurationIf: {},
    }],
  },
}
