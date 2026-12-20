import { mergeConfigs } from '../configMerger.ts'

import { vitestNestjsConfig } from './plugins/vitest/library-nestjs&library-vitest.ts'


export const libraryNestjsLibraryVitestConfig = mergeConfigs(
  vitestNestjsConfig
)
