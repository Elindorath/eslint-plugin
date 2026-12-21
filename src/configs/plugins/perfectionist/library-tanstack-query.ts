import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig, getRuleConfigOverride } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'


const SORT_OBJECTS_RULE = 'perfectionist/sort-objects'

const [, ...objectOptions] = getRuleConfig(SORT_OBJECTS_RULE, perfectionistJavascriptConfig)

// Options of the functions that the '@tanstack/query/*-property-order' rules check: those rules order them
const [, queryOptionsOption] = getRuleConfigOverride(SORT_OBJECTS_RULE, perfectionistJavascriptConfig, {
  customGroups: [],
  groups: [],
  type: 'unsorted',
  useConfigurationIf: {
    callingFunctionNamePattern: '^(infiniteQueryOptions|useInfiniteQuery|useSuspenseInfiniteQuery|useMutation)$',
  },
})

const perfectionistTanstackQueryConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // The first configuration matching an object applies
    [SORT_OBJECTS_RULE]: [ERROR, queryOptionsOption, ...objectOptions],
  },
}

export {
  perfectionistTanstackQueryConfig,
  queryOptionsOption,
}
