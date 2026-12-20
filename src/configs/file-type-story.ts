import { mergeConfigs } from '../configMerger.ts'

import { canonicalStoryConfig } from './plugins/canonical/file-type-story.ts'
import { eslintStoryConfig } from './plugins/eslint/file-type-story.ts'
import { importStoryConfig } from './plugins/import-x/file-type-story.ts'
import { sonarJsStoryConfig } from './plugins/sonarjs/file-type-story.ts'
import { unicornStoryConfig } from './plugins/unicorn/file-type-story.ts'


export const fileTypeStoryConfig = mergeConfigs(
  canonicalStoryConfig,
  eslintStoryConfig,
  importStoryConfig,
  sonarJsStoryConfig,
  unicornStoryConfig
)
