import { mergeConfigs } from '../configMerger.ts'

import { unicornCssLayoutConfig } from './plugins/unicorn/language-css-layout.ts'


export const languageCssLayoutConfig = mergeConfigs(
  unicornCssLayoutConfig
)
