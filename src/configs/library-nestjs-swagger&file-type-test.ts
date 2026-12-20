import { mergeConfigs } from '../configMerger.ts'

import { nestjsTypedSwaggerTestConfig } from './plugins/nestjs-typed/library-nestjs-swagger&file-type-test.ts'


export const libraryNestjsSwaggerFileTypeTestConfig = mergeConfigs(
  nestjsTypedSwaggerTestConfig
)
