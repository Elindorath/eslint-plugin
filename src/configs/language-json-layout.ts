import { mergeConfigs } from '../configMerger.ts'

import { jsonLayoutConfig } from './plugins/jsonc/language-json-layout.ts'
import { stylisticJsonLayoutConfig } from './plugins/stylistic/language-json-layout.ts'
import { unicornJsonLayoutConfig } from './plugins/unicorn/language-json-layout.ts'


export const languageJsonLayoutConfig = mergeConfigs(
  jsonLayoutConfig,
  stylisticJsonLayoutConfig,
  unicornJsonLayoutConfig
)
