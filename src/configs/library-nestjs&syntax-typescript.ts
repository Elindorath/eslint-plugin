import { mergeConfigs } from '../configMerger.ts'

import { nestjsTypedTypescriptConfig } from './plugins/nestjs-typed/library-nestjs&syntax-typescript.ts'
import { typescriptNestjsConfig } from './plugins/typescript-eslint/library-nestjs&syntax-typescript.ts'
import { unicornNestjsTypescriptConfig } from './plugins/unicorn/library-nestjs&syntax-typescript.ts'


export const libraryNestjsSyntaxTypescriptConfig = mergeConfigs(
  nestjsTypedTypescriptConfig,
  typescriptNestjsConfig,
  unicornNestjsTypescriptConfig
)
