import { mergeConfigs } from '../configMerger.ts'

import { eslintPluginConfig } from './plugins/eslint-plugin/library-eslint-plugin.ts'
import { perfectionistEslintPluginConfig } from './plugins/perfectionist/library-eslint-plugin.ts'


export const libraryEslintPluginConfig = mergeConfigs(
  eslintPluginConfig,
  perfectionistEslintPluginConfig
)
