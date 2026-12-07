import nestjsTypedPlugin from '@darraghor/eslint-plugin-nestjs-typed'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const nestjsTypedSwaggerConfig: FixedLinterConfig = {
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
    '@darraghor/nestjs-typed/api-method-should-specify-api-operation': [ERROR],
    '@darraghor/nestjs-typed/api-method-should-specify-api-response': [ERROR, {
      additionalCustomApiResponseDecorators: [],
    }],
    '@darraghor/nestjs-typed/api-operation-summary-description-capitalized': [ERROR],
    '@darraghor/nestjs-typed/api-property-matches-property-optionality': [ERROR, {
      checkRedundantRequired: true,
    }],
    '@darraghor/nestjs-typed/api-property-returning-array-should-set-array': [ERROR],
    '@darraghor/nestjs-typed/api-property-should-have-api-extra-models': [ERROR],
    '@darraghor/nestjs-typed/controllers-should-supply-api-tags': [ERROR],
    '@darraghor/nestjs-typed/swagger-file-upload-should-be-documented': [ERROR, {
      additionalSwaggerDecorators: [],
    }],
  },
}
