import { mergeConfigs } from '../configMerger.ts'

import { eslintEslintPluginTestConfig } from './plugins/eslint/library-eslint-plugin&file-type-test.ts'


export const libraryEslintPluginFileTypeTestConfig = mergeConfigs(
  eslintEslintPluginTestConfig
)
