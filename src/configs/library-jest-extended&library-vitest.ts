import { mergeConfigs } from '../configMerger.ts'

import { jestExtendedVitestConfig } from './plugins/jest-extended/library-jest-extended&library-vitest.ts'


export const libraryJestExtendedLibraryVitestConfig = mergeConfigs(
  jestExtendedVitestConfig
)
