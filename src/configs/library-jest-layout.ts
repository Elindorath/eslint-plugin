import { mergeConfigs } from '../configMerger.ts'

import { jestLayoutConfig } from './plugins/jest/library-jest-layout.ts'
import { jestFormattingLayoutConfig } from './plugins/jest-formatting/library-jest-layout.ts'


export const libraryJestLayoutConfig = mergeConfigs(
  jestLayoutConfig,
  jestFormattingLayoutConfig,
)
