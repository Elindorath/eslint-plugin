import { mergeConfigs } from '../configMerger.ts'

import { languageJsonLayoutConfig } from './language-json-layout.ts'


// JSONC lays out like JSON: the comments it adds have no layout rule that runs on the `json/jsonc` language
export const languageJsoncLayoutConfig = mergeConfigs(
  languageJsonLayoutConfig
)
