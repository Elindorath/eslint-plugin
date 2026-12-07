import { mergeConfigs } from '../configMerger.ts'

import { jestLayoutConfig } from './plugins/jest/library-jest-layout.ts'


export const libraryJestLayoutConfig = mergeConfigs(
  jestLayoutConfig,
)
