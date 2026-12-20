import { mergeConfigs } from '../configMerger.ts'

import { typescriptDeclarationConfig } from './plugins/typescript-eslint/syntax-typescript&file-type-declaration.ts'


export const syntaxTypescriptFileTypeDeclarationConfig = mergeConfigs(
  typescriptDeclarationConfig
)
