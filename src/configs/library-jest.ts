import { mergeConfigs } from '../configMerger.ts'

import { jestConfig } from './plugins/jest/library-jest.ts'


export const libraryJestConfig = mergeConfigs(
  jestConfig
)
