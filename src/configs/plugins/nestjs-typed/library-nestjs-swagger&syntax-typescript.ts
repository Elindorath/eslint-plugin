import nestjsTypedPlugin from '@darraghor/eslint-plugin-nestjs-typed'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const nestjsTypedSwaggerTypescriptConfig: FixedLinterConfig = {
  plugins: {
    /*
     * The plugin is typed with `@typescript-eslint/utils`, whose plugin shape differs from the one
     * ESLint declares. Rebuilding the object instead would break the single instance the
     * configurations share.
     */
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- See comment above
    '@darraghor/nestjs-typed': nestjsTypedPlugin.plugin as unknown as ESLint.Plugin,
  },

  rules: {
    '@darraghor/nestjs-typed/api-enum-property-best-practices': [ERROR],
  },
}
