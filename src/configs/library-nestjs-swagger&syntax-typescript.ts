import { mergeConfigs } from '../configMerger.ts'

import { nestjsTypedSwaggerTypescriptConfig } from './plugins/nestjs-typed/library-nestjs-swagger&syntax-typescript.ts'


export const libraryNestjsSwaggerSyntaxTypescriptConfig = mergeConfigs(
  nestjsTypedSwaggerTypescriptConfig
)
