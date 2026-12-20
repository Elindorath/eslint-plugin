import { mergeConfigs } from '../configMerger.ts'

import { importTestSupportConfig } from './plugins/import-x/file-type-test-support.ts'
import { noUnsanitizedTestSupportConfig } from './plugins/no-unsanitized/file-type-test-support.ts'


export const fileTypeTestSupportConfig = mergeConfigs(
  importTestSupportConfig,
  noUnsanitizedTestSupportConfig
)
