import { mergeConfigs } from '../configMerger.ts'

import { canonicalTypescriptConfig } from './plugins/canonical/syntax-typescript.ts'
import { eslintTypescriptConfig } from './plugins/eslint/syntax-typescript.ts'
import { importTypescriptConfig } from './plugins/import-x/syntax-typescript.ts'
import { perfectionistTypescriptConfig } from './plugins/perfectionist/syntax-typescript.ts'
import { securityTypescriptConfig } from './plugins/security/syntax-typescript.ts'
import { sonarjsTypescriptConfig } from './plugins/sonarjs/syntax-typescript.ts'
import { typescriptConfig } from './plugins/typescript-eslint/syntax-typescript.ts'
import { unicornTypescriptConfig } from './plugins/unicorn/syntax-typescript.ts'


export const syntaxTypescriptConfig = mergeConfigs(
  typescriptConfig,
  canonicalTypescriptConfig,
  eslintTypescriptConfig,
  importTypescriptConfig,
  perfectionistTypescriptConfig,
  securityTypescriptConfig,
  sonarjsTypescriptConfig,
  unicornTypescriptConfig,
)
