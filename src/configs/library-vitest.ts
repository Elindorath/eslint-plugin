import { mergeConfigs } from '../configMerger.ts'

import { eslintVitestConfig } from './plugins/eslint/library-vitest.ts'
import { vitestConfig } from './plugins/vitest/library-vitest.ts'


export const libraryVitestConfig = mergeConfigs(
  eslintVitestConfig,
  vitestConfig
)
