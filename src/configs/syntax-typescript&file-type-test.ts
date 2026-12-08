import { mergeConfigs } from '../configMerger.ts'

import { sonarJsTestTypescriptConfig } from './plugins/sonarjs/syntax-typescript&file-type-test.ts'
import { typescriptTestConfig } from './plugins/typescript-eslint/syntax-typescript&file-type-test.ts'


export const syntaxTypescriptFileTypeTestConfig = mergeConfigs(
  typescriptTestConfig,
  sonarJsTestTypescriptConfig
)
