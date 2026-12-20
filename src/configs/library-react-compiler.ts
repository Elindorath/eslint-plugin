import { mergeConfigs } from '../configMerger.ts'

import { eslintReactCompilerConfig } from './plugins/eslint-react/library-react-compiler.ts'


export const libraryReactCompilerConfig = mergeConfigs(
  eslintReactCompilerConfig
)
