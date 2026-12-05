import { mergeConfigs } from '../configMerger.ts'

import { sonarJsTestConfig } from './plugins/sonarjs/file-type-test.ts'


export const fileTypeTestConfig = mergeConfigs(
  sonarJsTestConfig
)
