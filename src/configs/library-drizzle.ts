import { mergeConfigs } from '../configMerger.ts'

import { cspellDrizzleConfig } from './plugins/cspell/library-drizzle.ts'
import { unicornDrizzleConfig } from './plugins/unicorn/library-drizzle.ts'


export const libraryDrizzleConfig = mergeConfigs(
  cspellDrizzleConfig,
  unicornDrizzleConfig
)
