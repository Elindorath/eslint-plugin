import { mergeConfigs } from '../configMerger.ts'

import { nestjsTypedTestConfig } from './plugins/nestjs-typed/library-nestjs&file-type-test.ts'


export const libraryNestjsFileTypeTestConfig = mergeConfigs(
  nestjsTypedTestConfig
)
