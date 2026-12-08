import { mergeConfigs } from '../configMerger.ts'

import { unicornDrizzleConfig } from './plugins/unicorn/library-drizzle.ts'


export const libraryDrizzleConfig = mergeConfigs(
  unicornDrizzleConfig
)
