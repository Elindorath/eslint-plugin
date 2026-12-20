import { mergeConfigs } from '../configMerger.ts'

import { canonicalEntrypointConfig } from './plugins/canonical/file-type-entrypoint.ts'
import { filenamesEntrypointConfig } from './plugins/filenames-simple/file-type-entrypoint.ts'
import { unicornEntrypointConfig } from './plugins/unicorn/file-type-entrypoint.ts'


export const fileTypeEntrypointConfig = mergeConfigs(
  canonicalEntrypointConfig,
  filenamesEntrypointConfig,
  unicornEntrypointConfig
)
