import { mergeConfigs } from '../configMerger.ts'

import { canonicalDeclarationConfig } from './plugins/canonical/file-type-declaration.ts'
import { eslintDeclarationConfig } from './plugins/eslint/file-type-declaration.ts'
import { importDeclarationConfig } from './plugins/import-x/file-type-declaration.ts'


export const fileTypeDeclarationConfig = mergeConfigs(
  canonicalDeclarationConfig,
  eslintDeclarationConfig,
  importDeclarationConfig
)
