import { mergeConfigs } from '../configMerger.ts'

import { zodConfig } from './plugins/zod/library-zod.ts'


export const libraryZodConfig = mergeConfigs(
  zodConfig
)
