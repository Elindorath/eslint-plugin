import { mergeConfigs } from '../configMerger.ts'

import { eslintDeclarationConfig } from './plugins/eslint/file-type-declaration.ts'
import { importDeclarationConfig } from './plugins/import-x/file-type-declaration.ts'
import { sonarJsDeclarationConfig } from './plugins/sonarjs/file-type-declaration.ts'


export const fileTypeDeclarationConfig = mergeConfigs(
  eslintDeclarationConfig,
  importDeclarationConfig,
  sonarJsDeclarationConfig
)
