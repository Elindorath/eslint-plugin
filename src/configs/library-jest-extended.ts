import { mergeConfigs } from '../configMerger.ts'

import { jestExtendedConfig } from './plugins/jest-extended/library-jest-extended.ts'


export const libraryJestExtendedConfig = mergeConfigs(
  jestExtendedConfig
)
