import { mergeConfigs } from '../configMerger.ts'

import { storybookToolingConfig } from './plugins/storybook/library-storybook&file-type-tooling.ts'


export const libraryStorybookFileTypeToolingConfig = mergeConfigs(
  storybookToolingConfig
)
