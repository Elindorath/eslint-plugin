import { mergeConfigs } from '../configMerger.ts'

import { unicornNestjsZodTypescriptConfig } from './plugins/unicorn/library-nestjs&library-zod&syntax-typescript.ts'


export const libraryNestjsLibraryZodSyntaxTypescriptConfig = mergeConfigs(
  unicornNestjsZodTypescriptConfig
)
