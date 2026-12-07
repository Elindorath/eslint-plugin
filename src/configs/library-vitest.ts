import { mergeConfigs } from '../configMerger.ts'

import { jestDomConfig } from './plugins/jest-dom/library-jest.ts'
import { jestExtendedVitestConfig } from './plugins/jest-extended/library-vitest.ts'
import { vitestConfig } from './plugins/vitest/library-vitest.ts'


export const libraryVitestConfig = mergeConfigs(
  vitestConfig,
  jestDomConfig,
  jestExtendedVitestConfig,
)
