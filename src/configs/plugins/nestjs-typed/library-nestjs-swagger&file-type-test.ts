import nestjsTypedPlugin from '@darraghor/eslint-plugin-nestjs-typed'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const nestjsTypedSwaggerTestConfig: FixedLinterConfig = {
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
    // OFF as a controller declared in a test is not part of the documented API
    '@darraghor/nestjs-typed/api-method-should-specify-api-operation': [OFF],
    // OFF as a controller declared in a test is not part of the documented API
    '@darraghor/nestjs-typed/api-method-should-specify-api-response': [OFF],
    // OFF as a controller declared in a test is not part of the documented API
    '@darraghor/nestjs-typed/controllers-should-supply-api-tags': [OFF],
  },
}
