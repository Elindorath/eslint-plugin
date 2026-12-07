import { mergeConfigs } from '../configMerger.ts'

import { eslintNestjsConfig } from './plugins/eslint/library-nestjs.ts'
import { filenamesNestjsConfig } from './plugins/filenames-simple/library-nestjs.ts'
import { nestjsTypedConfig } from './plugins/nestjs-typed/library-nestjs.ts'
import { perfectionistNestjsConfig } from './plugins/perfectionist/library-nestjs.ts'
import { unicornNestjsConfig } from './plugins/unicorn/library-nestjs.ts'


export const libraryNestjsConfig = mergeConfigs(
  eslintNestjsConfig,
  filenamesNestjsConfig,
  nestjsTypedConfig,
  perfectionistNestjsConfig,
  unicornNestjsConfig
)
