import nestjsTypedPlugin from '@darraghor/eslint-plugin-nestjs-typed'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const nestjsTypedTypescriptConfig: FixedLinterConfig = {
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
    '@darraghor/nestjs-typed/all-properties-have-explicit-defined': [ERROR, {
      additionalDecorators: [],
    }],
    '@darraghor/nestjs-typed/forward-ref-injection-should-use-wrapper-type': [ERROR],
    '@darraghor/nestjs-typed/validated-non-primitive-property-needs-type-decorator': [ERROR, {
      additionalCustomValidatorDecorators: [],
      additionalTypeDecorators: [],
    }],
  },
}
