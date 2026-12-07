import { mergeConfigs } from '../configMerger.ts'

import { unicornZodTypescriptConfig } from './plugins/unicorn/library-zod&syntax-typescript.ts'


export const libraryZodSyntaxTypescriptConfig = mergeConfigs(
  unicornZodTypescriptConfig
)
