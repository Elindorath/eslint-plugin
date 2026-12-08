import { mergeConfigs } from '../configMerger.ts'

import { vitestConfig } from './plugins/vitest/library-vitest.ts'


export const libraryVitestConfig = mergeConfigs(
  vitestConfig
)
