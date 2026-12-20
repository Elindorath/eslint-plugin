import { mergeConfigs } from '../configMerger.ts'

import { vitestTestSupportConfig } from './plugins/vitest/library-vitest&file-type-test-support.ts'


export const libraryVitestFileTypeTestSupportConfig = mergeConfigs(
  vitestTestSupportConfig
)
