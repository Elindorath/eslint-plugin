import { mergeConfigs } from '../configMerger.ts'

import { stylisticTypescriptLayoutConfig } from './plugins/stylistic/syntax-typescript-layout.ts'


export const syntaxTypescriptLayoutConfig = mergeConfigs(
  stylisticTypescriptLayoutConfig
)
