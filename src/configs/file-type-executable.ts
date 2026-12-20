import { mergeConfigs } from '../configMerger.ts'

import { esXExecutableConfig } from './plugins/es-x/file-type-executable.ts'
import { importExecutableConfig } from './plugins/import-x/file-type-executable.ts'
import { unicornExecutableConfig } from './plugins/unicorn/file-type-executable.ts'


export const fileTypeExecutableConfig = mergeConfigs(
  esXExecutableConfig,
  importExecutableConfig,
  unicornExecutableConfig
)
