import unicornPlugin from 'eslint-plugin-unicorn'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { unicornTypescriptConfig } from './syntax-typescript.ts'


export const unicornZodTypescriptConfig: FixedLinterConfig = {
  plugins: {
    unicorn: unicornPlugin,
  },

  rules: {
    'unicorn/no-non-function-verb-prefix': getRuleConfigOverride('unicorn/no-non-function-verb-prefix', unicornTypescriptConfig, {
      // Configured value, as `zod/consistent-schema-var-name` names every schema after `Schema`, such as `createCategorySchema`
      ignore: ['Schema$'],
    }),
  },
}
