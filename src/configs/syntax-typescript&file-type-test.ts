import { mergeConfigs } from '../configMerger.ts'

import { sonarJsTestTypescriptConfig } from './plugins/sonarjs/syntax-typescript&file-type-test.ts'


export const syntaxTypescriptFileTypeTestConfig = mergeConfigs(
  sonarJsTestTypescriptConfig
)
