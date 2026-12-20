import { mergeConfigs } from '../configMerger.ts'

import { canonicalToolingConfig } from './plugins/canonical/file-type-tooling.ts'
import { eslintToolingConfig } from './plugins/eslint/file-type-tooling.ts'
import { importToolingConfig } from './plugins/import-x/file-type-tooling.ts'


export const fileTypeToolingConfig = mergeConfigs(
  canonicalToolingConfig,
  eslintToolingConfig,
  importToolingConfig
)
