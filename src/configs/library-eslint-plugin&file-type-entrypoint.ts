import { mergeConfigs } from '../configMerger.ts'

import { eslintEslintPluginEntrypointConfig } from './plugins/eslint/library-eslint-plugin&file-type-entrypoint.ts'


export const libraryEslintPluginFileTypeEntrypointConfig = mergeConfigs(
  eslintEslintPluginEntrypointConfig
)
