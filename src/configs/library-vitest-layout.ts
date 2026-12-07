import { mergeConfigs } from '../configMerger.ts'

import { vitestLayoutConfig } from './plugins/vitest/library-vitest-layout.ts'


export const libraryVitestLayoutConfig = mergeConfigs(
  vitestLayoutConfig,
)
