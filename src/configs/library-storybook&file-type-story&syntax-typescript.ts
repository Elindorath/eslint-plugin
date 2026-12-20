import { mergeConfigs } from '../configMerger.ts'

import { storybookStoryTypescriptConfig } from './plugins/storybook/library-storybook&file-type-story&syntax-typescript.ts'


export const libraryStorybookFileTypeStorySyntaxTypescriptConfig = mergeConfigs(
  storybookStoryTypescriptConfig
)
