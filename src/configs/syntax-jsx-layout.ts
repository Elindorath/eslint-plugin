import { mergeConfigs } from '../configMerger.ts'

import { stylisticJsxLayoutConfig } from './plugins/stylistic/syntax-jsx-layout.ts'


export const syntaxJsxLayoutConfig = mergeConfigs(
  stylisticJsxLayoutConfig
)
