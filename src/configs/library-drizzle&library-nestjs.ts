import { mergeConfigs } from '../configMerger.ts'

import { perfectionistDrizzleNestjsConfig } from './plugins/perfectionist/library-drizzle&library-nestjs.ts'


export const libraryDrizzleLibraryNestjsConfig = mergeConfigs(
  perfectionistDrizzleNestjsConfig
)
