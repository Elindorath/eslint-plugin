import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsTestConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    'sonarjs/assertions-in-test-cases': [ERROR],
    'sonarjs/assertions-in-tests': [ERROR],
    'sonarjs/async-test-assertions': [ERROR],
    // TODO: Should be put in a library chai specific configuration file
    'sonarjs/chai-determinate-assertion': [ERROR],
    'sonarjs/composite-assertions': [ERROR],
    // TODO: Should be put in a library mocha specific configuration file
    'sonarjs/disabled-timeout': [ERROR],
    'sonarjs/explicit-test-skip': [ERROR],
    'sonarjs/hooks-before-test-cases': [ERROR],
    'sonarjs/inverted-assertion-arguments': [ERROR],
    // OFF as a `describe` callback holds a whole test suite
    'sonarjs/max-lines-per-function': [OFF],
    // TODO: Should be put in a library chai/mocha specific configuration file
    'sonarjs/no-code-after-done': [ERROR],
    // TODO: Should be put in a library Playwright/Cypress specific configuration file
    'sonarjs/no-debug-commands-in-ui-tests': [ERROR],
    'sonarjs/no-duplicate-parameterized-test-case': [ERROR],
    // OFF as test cases repeat their titles, inputs and expectations
    'sonarjs/no-duplicate-string': [OFF],
    'sonarjs/no-duplicate-test-title': [ERROR],
    'sonarjs/no-empty-parameterized-test-dataset': [ERROR],
    'sonarjs/no-empty-test-file': [ERROR],
    'sonarjs/no-empty-test-title': [ERROR],
    'sonarjs/no-exclusive-tests': [ERROR],
    'sonarjs/no-fixed-wait-in-tests': [ERROR],
    // TODO: Should be put in a library Playwright/Cypress specific configuration file
    'sonarjs/no-forced-browser-interaction': [ERROR],
    // TODO: Should be put in a library chai/mocha specific configuration file
    'sonarjs/no-incomplete-assertions': [ERROR],
    'sonarjs/no-interpolation-in-inline-snapshots': [ERROR],
    'sonarjs/no-mixed-completion-style': [ERROR],
    // TODO: Should be put in a library playwright specific configuration file
    'sonarjs/no-networkidle-wait': [ERROR],
    // TODO: Should be put in a library chai/mocha specific configuration file
    'sonarjs/no-same-argument-assert': [ERROR],
    // TODO: Should be put in a library chai/mocha specific configuration file
    'sonarjs/no-skipped-tests': [ERROR],
    'sonarjs/no-trivial-assertions': [ERROR],
    'sonarjs/parameterized-tests': [ERROR],
    // TODO: Should be put in a library cypress specific configuration file
    'sonarjs/prefer-cypress-should': [ERROR],
    'sonarjs/prefer-specific-assertions': [ERROR],
    // TODO: Should be put in a library chai/mocha specific configuration file
    'sonarjs/stable-tests': [ERROR],
    'sonarjs/synchronous-suite-callback': [ERROR],
    // TODO: Should be put in a library chai/mocha specific configuration file
    'sonarjs/test-check-exception': [ERROR],
    // TODO: Should be put in a library testing-library specific configuration file
    'sonarjs/testing-library-prefer-query-by-disappearance': [ERROR],
    // TODO: Should be put in a library testing-library specific configuration file
    'sonarjs/testing-library-query-assertion': [ERROR],
    // TODO: Should be put in a library vitest specific configuration file
    'sonarjs/vitest-mock-at-module-scope': [ERROR],
  },
}
