import vitestPlugin from '@vitest/eslint-plugin'

import { ERROR, OFF, WARN } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const vitestConfig: FixedLinterConfig = {
  plugins: {
    vitest: vitestPlugin,
  },

  /*
   * The Vitest globals are left out: the 'vitest/prefer-importing-vitest-globals' rule has them imported,
   * which `@typescript-eslint/no-shadow` reports when they are declared as globals
   */
  rules: {
    'vitest/consistent-each-for': [ERROR, {
      // Configured value as `.for` passes the test context
      it: 'for',
      // Configured value as `.for` passes the test context
      test: 'for',
    }],
    'vitest/consistent-test-filename': [ERROR, {
      allTestPattern: String.raw`.*\.(test|spec)\.[tj]sx?$`,
      pattern: String.raw`.*\.test\.[tj]sx?$`,
    }],
    'vitest/consistent-test-it': [ERROR, {
      // Configured value, as `require-top-level-describe` leaves only `it.extend()` at the top level
      fn: 'it',
      withinDescribe: 'it',
    }],
    'vitest/consistent-vitest-vi': [ERROR, {
      fn: 'vi',
    }],
    'vitest/expect-expect': [ERROR, {
      additionalTestBlockFunctions: [],
      assertFunctionNames: ['expect', 'assert'],
    }],
    'vitest/hoisted-apis-on-top': [ERROR],
    'vitest/max-expects': [ERROR, {
      max: 5,
    }],
    'vitest/max-nested-describe': [ERROR, {
      max: 5,
    }],
    'vitest/no-alias-methods': [ERROR],
    'vitest/no-commented-out-tests': [ERROR],
    'vitest/no-conditional-expect': [ERROR, {
      expectAssertions: false,
    }],
    'vitest/no-conditional-in-test': [ERROR],
    'vitest/no-conditional-tests': [ERROR],
    // Only WARN because it is better to have a skipped test than no test at all
    'vitest/no-disabled-tests': [WARN],
    'vitest/no-duplicate-hooks': [ERROR],
    'vitest/no-focused-tests': [ERROR, {
      fixable: true,
    }],
    // Could be debatable
    'vitest/no-hooks': [ERROR, {
      allow: [],
    }],
    'vitest/no-identical-title': [ERROR],
    'vitest/no-import-node-test': [ERROR],
    // OFF as we prefer importing the Vitest globals
    'vitest/no-importing-vitest-globals': [OFF],
    'vitest/no-interpolation-in-snapshots': [ERROR],
    'vitest/no-large-snapshots': [ERROR, {
      allowedSnapshots: {},
      inlineMaxSize: 50,
      maxSize: 50,
    }],
    'vitest/no-mocks-import': [ERROR],
    // TODO: Should be populated with unwanted matchers
    'vitest/no-restricted-matchers': [ERROR, {}],
    // TODO: Should be populated with unwanted vi methods
    'vitest/no-restricted-vi-methods': [ERROR, {}],
    'vitest/no-standalone-expect': [ERROR, {
      additionalTestBlockFunctions: [],
    }],
    'vitest/no-test-prefixes': [ERROR],
    'vitest/no-test-return-statement': [ERROR],
    'vitest/no-unneeded-async-expect-function': [ERROR],
    'vitest/prefer-called-exactly-once-with': [ERROR],
    'vitest/prefer-called-once': [ERROR],
    // OFF as we prefer the 'vitest/prefer-called-once' rule
    'vitest/prefer-called-times': [OFF],
    'vitest/prefer-called-with': [ERROR],
    'vitest/prefer-comparison-matcher': [ERROR],
    // OFF as 'vitest/valid-title' only accepts a function title with type information
    'vitest/prefer-describe-function-title': [OFF],
    'vitest/prefer-each': [ERROR],
    'vitest/prefer-equality-matcher': [ERROR],
    'vitest/prefer-expect-assertions': [ERROR, {
      disallowHasAssertions: false,
      // Configured value
      onlyFunctionsWithAsyncKeyword: true,
      // Configured value
      onlyFunctionsWithExpectInCallback: true,
      // Configured value
      onlyFunctionsWithExpectInLoop: true,
    }],
    'vitest/prefer-expect-resolves': [ERROR],
    'vitest/prefer-expect-type-of': [ERROR],
    'vitest/prefer-hooks-in-order': [ERROR],
    'vitest/prefer-hooks-on-top': [ERROR],
    'vitest/prefer-import-in-mock': [ERROR, {
      fixable: true,
    }],
    'vitest/prefer-importing-vitest-globals': [ERROR],
    'vitest/prefer-lowercase-title': [ERROR, {
      allowedPrefixes: [],
      ignore: [],
      // Configured value
      ignoreTopLevelDescribe: true,
      lowercaseFirstCharacterOnly: true,
    }],
    'vitest/prefer-mock-promise-shorthand': [ERROR],
    'vitest/prefer-mock-return-shorthand': [ERROR],
    'vitest/prefer-snapshot-hint': [ERROR, 'multi'],
    'vitest/prefer-spy-on': [ERROR],
    'vitest/prefer-strict-boolean-matchers': [ERROR],
    'vitest/prefer-strict-equal': [ERROR],
    'vitest/prefer-to-be': [ERROR],
    // OFF as it clashes with the 'vitest/prefer-strict-boolean-matchers' rule
    'vitest/prefer-to-be-falsy': [OFF],
    'vitest/prefer-to-be-object': [ERROR],
    // OFF as it clashes with the 'vitest/prefer-strict-boolean-matchers' rule
    'vitest/prefer-to-be-truthy': [OFF],
    'vitest/prefer-to-contain': [ERROR],
    'vitest/prefer-to-have-been-called-times': [ERROR],
    'vitest/prefer-to-have-length': [ERROR],
    'vitest/require-awaited-expect-poll': [ERROR],
    'vitest/require-hook': [ERROR, {
      allowedFunctionCalls: [],
    }],
    'vitest/require-local-test-context-for-concurrent-snapshots': [ERROR],
    // OFF as the timeout set in the Vitest configuration suffices
    'vitest/require-test-timeout': [OFF],
    'vitest/require-to-throw-message': [ERROR],
    'vitest/require-top-level-describe': [ERROR, {
      // Configured value
      maxNumberOfTopLevelDescribes: 1,
    }],
    'vitest/valid-describe-callback': [ERROR],
    'vitest/valid-expect': [ERROR, {
      // Configured value
      alwaysAwait: true,
      asyncMatchers: [
        'toReject',
        'toResolve',
      ],
      maxArgs: 1,
      minArgs: 1,
    }],
    'vitest/valid-expect-in-promise': [ERROR],
    'vitest/valid-title': [ERROR, {
      ignoreTypeOfDescribeName: false,
      allowArguments: false,
      disallowedWords: [],
      // Configured value
      mustMatch: {
        it: ['^should'],
        test: ['^that'],
      },
      mustNotMatch: {},
    }],
    // Only WARN as a todo test is a reminder, not a failure
    'vitest/warn-todo': [WARN],
  },
}
