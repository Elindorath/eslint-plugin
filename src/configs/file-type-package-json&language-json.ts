import { mergeConfigs } from '../configMerger.ts'

import { jsonPackageJsonConfig } from './plugins/jsonc/file-type-package-json&language-json.ts'
import { packageJsonConfig } from './plugins/package-json/file-type-package-json&language-json.ts'


export const fileTypePackageJsonLanguageJsonConfig = mergeConfigs(
  jsonPackageJsonConfig,
  packageJsonConfig
)
