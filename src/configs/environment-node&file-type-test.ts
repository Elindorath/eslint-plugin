import { mergeConfigs } from '../configMerger.ts'

import { nTestNodeConfig } from './plugins/n/environment-node&file-type-test.ts'


export const environmentNodeFileTypeTestConfig = mergeConfigs(
  nTestNodeConfig
)
