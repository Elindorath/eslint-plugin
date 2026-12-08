/**
 * TODO: fix it when this plugin expose typings
 */
// @ts-expect-error: TS7016 because this plugin doesn't expose typings
import noUnsanitizedPlugin from 'eslint-plugin-no-unsanitized'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const noUnsanitizedTestConfig: FixedLinterConfig = {
  plugins: {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- Caused by the absence of types.
    'no-unsanitized': noUnsanitizedPlugin,
  },

  rules: {
    // OFF as tests load modules and fixtures from computed paths
    'no-unsanitized/method': [OFF],
  },
}
