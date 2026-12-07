import { mergeConfigs } from '../configMerger.ts'

import { importZodConfig } from './plugins/import-x/library-zod.ts'
import { zodConfig } from './plugins/zod/library-zod.ts'


export const libraryZodConfig = mergeConfigs(
  importZodConfig,
  zodConfig
)
