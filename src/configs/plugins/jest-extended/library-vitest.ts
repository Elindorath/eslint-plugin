/**
 * TODO: fix it when this plugin expose typings
 */
// @ts-expect-error: TS7016 because this plugin doesn't expose typings
import jestExtendedPlugin from 'eslint-plugin-jest-extended'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const jestExtendedVitestConfig: FixedLinterConfig = {
  plugins: {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- Caused by the absence of types.
    'jest-extended': jestExtendedPlugin,
  },

  /* ----- Settings ----- */
  settings: {
    // The rules ignore an `expect` imported from any other package
    jest: {
      globalPackage: 'vitest',
    },
  },

  /* ----- Rules ----- */
  rules: {
    'jest-extended/prefer-to-be-array': [ERROR],
    'jest-extended/prefer-to-be-false': [ERROR],
    'jest-extended/prefer-to-be-object': [ERROR],
    'jest-extended/prefer-to-be-true': [ERROR],
    // OFF as it is superseded by the 'vitest/prefer-called-once' rule, which suggests Vitest's own matcher
    'jest-extended/prefer-to-have-been-called-once': [OFF],
  },
}
