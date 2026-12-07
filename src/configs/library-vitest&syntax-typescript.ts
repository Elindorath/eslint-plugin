import { mergeConfigs } from '../configMerger.ts'

import { libraryVitestConfig } from './library-vitest.ts'
import { vitestTypescriptConfig } from './plugins/vitest/library-vitest&syntax-typescript.ts'
import { syntaxTypescriptConfig } from './syntax-typescript.ts'


export const libraryVitestSyntaxTypescriptConfig = mergeConfigs(
  syntaxTypescriptConfig,
  libraryVitestConfig,
  vitestTypescriptConfig,
)
