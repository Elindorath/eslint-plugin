import { mergeConfigs } from '../configMerger.ts'

import { typescriptStoryConfig } from './plugins/typescript-eslint/syntax-typescript&file-type-story.ts'


export const syntaxTypescriptFileTypeStoryConfig = mergeConfigs(
  typescriptStoryConfig
)
