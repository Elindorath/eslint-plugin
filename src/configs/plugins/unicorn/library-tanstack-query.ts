import unicornPlugin from 'eslint-plugin-unicorn'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const unicornTanstackQueryConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/name-replacements': [ERROR, {
      // Configured value, with the names of TanStack Query options and query function context
      allowList: {
        getNextPageParam: true,
        getPreviousPageParam: true,
        initialPageParam: true,
        mutationFn: true,
        pageParam: true,
        pageParams: true,
        queryFn: true,
      },
    }],
  },
}
