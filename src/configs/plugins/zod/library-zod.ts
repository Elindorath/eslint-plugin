import zodPlugin from 'eslint-plugin-zod'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const zodConfig: FixedLinterConfig = {
  plugins: {
    zod: zodPlugin,
  },

  rules: {
    'zod/array-style': [ERROR, {
      style: 'function',
    }],
    'zod/consistent-import': [ERROR, {
      syntax: 'namespace',
    }],
    'zod/consistent-import-source': [ERROR, {
      sources: ['zod'],
    }],
    'zod/consistent-object-property-key-style': [ERROR, {
      allow: ['object', 'looseObject', 'strictObject'],
      style: 'camelCase',
    }],
    // OFF as whether an object accepts unknown keys depends on the data it validates
    'zod/consistent-object-schema-type': [OFF, {
      allow: ['object'],
    }],
    'zod/consistent-schema-output-type-style': [ERROR, {
      style: 'output',
    }],
    'zod/consistent-schema-var-name': [ERROR, {
      after: 'Schema',
      before: '',
    }],
    'zod/no-any-schema': [ERROR],
    'zod/no-coerce-boolean': [ERROR],
    'zod/no-conflicting-checks': [ERROR, {
      checkConfusingCases: true,
      checkImpossibleCases: true,
      checkInapplicableChecks: true,
    }],
    'zod/no-duplicate-schema-methods': [ERROR],
    'zod/no-duplicate-union-members': [ERROR],
    // OFF as it only serves `zod-compiler`
    'zod/no-dynamic-schema-value': [OFF],
    'zod/no-empty-custom-schema': [ERROR],
    // OFF as a schema factory, such as a generic page of items, builds its schema in a function
    'zod/no-function-scoped-schema': [OFF],
    'zod/no-native-enum': [ERROR],
    'zod/no-number-schema-with-finite': [ERROR],
    'zod/no-number-schema-with-int': [ERROR],
    'zod/no-number-schema-with-is-finite': [ERROR],
    'zod/no-number-schema-with-is-int': [ERROR],
    'zod/no-number-schema-with-safe': [ERROR],
    'zod/no-number-schema-with-step': [ERROR],
    'zod/no-optional-and-default-together': [ERROR, {
      preferredMethod: 'none',
    }],
    'zod/no-promise-schema': [ERROR],
    'zod/no-reshape-on-refined-object': [ERROR],
    'zod/no-schema-with-is-nullable': [ERROR],
    'zod/no-schema-with-is-optional': [ERROR],
    'zod/no-throw-in-refine': [ERROR],
    'zod/no-transform-in-record-key': [ERROR],
    // OFF as `z.unknown()` is the schema of a value the code doesn't inspect
    'zod/no-unknown-schema': [OFF],
    'zod/no-unnecessary-readonly': [ERROR],
    'zod/prefer-enum-over-literal-union': [ERROR],
    'zod/prefer-loose-object': [ERROR],
    'zod/prefer-map-set-size-over-min-max': [ERROR],
    'zod/prefer-meta': [ERROR],
    'zod/prefer-meta-last': [ERROR],
    'zod/prefer-nullish': [ERROR],
    'zod/prefer-strict-object': [ERROR],
    'zod/prefer-string-length-over-min-max': [ERROR],
    // OFF as trimming changes the parsed value, and not every string is user input
    'zod/prefer-string-schema-with-trim': [OFF],
    'zod/prefer-top-level-string-formats': [ERROR],
    // OFF as trimming changes the parsed value, such as a password
    'zod/prefer-trim-before-string-length-checks': [OFF],
    'zod/prefer-tuple-over-array-length': [ERROR],
    // Requires Zod 4.6 or later
    'zod/prefer-validate': [ERROR],
    'zod/require-brand-type-parameter': [ERROR],
    'zod/require-error-message': [ERROR],
    // OFF as an error message may come from a function, such as a translation
    'zod/schema-error-property-style': [OFF, {
      selector: 'Literal,TemplateLiteral',
      example: "'error message'",
    }],
    'zod/union-intersection-style': [ERROR, {
      style: 'function',
    }],
  },
}
