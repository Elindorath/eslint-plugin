import { mergeConfigs } from '../configMerger.ts'

import { perfectionistTanstackQueryConfig } from './plugins/perfectionist/library-tanstack-query.ts'
import { tanstackQueryConfig } from './plugins/tanstack-query/library-tanstack-query.ts'
import { unicornTanstackQueryConfig } from './plugins/unicorn/library-tanstack-query.ts'


export const libraryTanstackQueryConfig = mergeConfigs(
  perfectionistTanstackQueryConfig,
  tanstackQueryConfig,
  unicornTanstackQueryConfig
)
