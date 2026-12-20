import { mergeConfigs } from '../configMerger.ts'

import { perfectionistDrizzleEslintPluginConfig } from './plugins/perfectionist/library-drizzle&library-eslint-plugin.ts'


export const libraryDrizzleLibraryEslintPluginConfig = mergeConfigs(
  perfectionistDrizzleEslintPluginConfig
)
