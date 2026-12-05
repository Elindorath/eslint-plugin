import { mergeConfigs } from '../configMerger.ts'

import { eslintPluginTypescriptConfig } from './plugins/eslint-plugin/library-eslint-plugin&syntax-typescript.ts'


export const libraryEslintPluginSyntaxTypescriptConfig = mergeConfigs(
  eslintPluginTypescriptConfig
)
