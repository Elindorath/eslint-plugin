import nestjsTypedPlugin from '@darraghor/eslint-plugin-nestjs-typed'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const nestjsTypedConfig: FixedLinterConfig = {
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
    '@darraghor/nestjs-typed/all-properties-are-whitelisted': [ERROR, {
      additionalDecorators: [],
    }],
    // OFF as guards are often applied globally, through `APP_GUARD`
    '@darraghor/nestjs-typed/api-methods-should-be-guarded': [OFF],
    '@darraghor/nestjs-typed/injectable-should-be-provided': [ERROR, {
      filterFromPaths: ['dist', 'node_modules', '.test.', '.spec.'],
      src: ['src/**/*.ts'],
    }],
    '@darraghor/nestjs-typed/no-duplicate-decorators': [ERROR, {
      customList: [],
    }],
    '@darraghor/nestjs-typed/param-decorator-name-matches-route-param': [ERROR, {
      shouldCheckController: true,
    }],
    '@darraghor/nestjs-typed/provided-injected-should-match-factory-parameters': [ERROR],
    '@darraghor/nestjs-typed/sort-module-metadata-arrays': [ERROR, {
      locale: 'en-US',
    }],
    '@darraghor/nestjs-typed/uploaded-file-should-be-validated': [ERROR, {
      additionalFileValidationDecorators: [],
      additionalFileValidationPipes: [],
    }],
    '@darraghor/nestjs-typed/use-correct-endpoint-naming-convention': [ERROR, {
      caseFormat: 'kebab-case',
      // Configured value, as not every route names a collection, such as `health` or `auth/login`
      checkPluralization: false,
    }],
    // OFF as NestJS documents instantiating its `Logger` in the class using it
    '@darraghor/nestjs-typed/use-dependency-injection': [OFF],
    '@darraghor/nestjs-typed/use-injectable-provided-token': [ERROR],
    '@darraghor/nestjs-typed/validate-nested-of-array-should-set-each': [ERROR],
    '@darraghor/nestjs-typed/validation-pipe-should-use-forbid-unknown': [ERROR],
  },
}
