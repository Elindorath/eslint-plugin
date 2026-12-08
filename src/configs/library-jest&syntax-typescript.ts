import { mergeConfigs } from '../configMerger.ts'

import { jestTypescriptConfig } from './plugins/jest/library-jest&syntax-typescript.ts'


export const libraryJestSyntaxTypescriptConfig = mergeConfigs(
  jestTypescriptConfig
)
