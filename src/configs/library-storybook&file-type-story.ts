import { mergeConfigs } from '../configMerger.ts'

import { storybookStoryConfig } from './plugins/storybook/library-storybook&file-type-story.ts'


export const libraryStorybookFileTypeStoryConfig = mergeConfigs(
  storybookStoryConfig
)
