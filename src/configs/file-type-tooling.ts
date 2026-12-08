import { mergeConfigs } from '../configMerger.ts'

import { eslintToolingConfig } from './plugins/eslint/file-type-tooling.ts'
import { importToolingConfig } from './plugins/import-x/file-type-tooling.ts'


export const fileTypeToolingConfig = mergeConfigs(
  eslintToolingConfig,
  importToolingConfig
)
