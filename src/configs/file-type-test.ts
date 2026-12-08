import { mergeConfigs } from '../configMerger.ts'

import { eslintTestConfig } from './plugins/eslint/file-type-test.ts'
import { noUnsanitizedTestConfig } from './plugins/no-unsanitized/file-type-test.ts'
import { sonarJsTestConfig } from './plugins/sonarjs/file-type-test.ts'
import { unicornTestConfig } from './plugins/unicorn/file-type-test.ts'


export const fileTypeTestConfig = mergeConfigs(
  eslintTestConfig,
  noUnsanitizedTestConfig,
  sonarJsTestConfig,
  unicornTestConfig
)
