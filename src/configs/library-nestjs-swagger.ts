import { mergeConfigs } from '../configMerger.ts'

import { nestjsTypedSwaggerConfig } from './plugins/nestjs-typed/library-nestjs-swagger.ts'


export const libraryNestjsSwaggerConfig = mergeConfigs(
  nestjsTypedSwaggerConfig
)
