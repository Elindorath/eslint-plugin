import { mergeConfigs } from '../configMerger.ts'

import { vitestTypescriptConfig } from './plugins/vitest/library-vitest&syntax-typescript.ts'


export const libraryVitestSyntaxTypescriptConfig = mergeConfigs(
  vitestTypescriptConfig
)
