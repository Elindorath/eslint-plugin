/**
 * TODO: fix it when this plugin expose typings
 */
// @ts-expect-error: TS7016 because this plugin doesn't expose typings
import reactPerformancePlugin from 'eslint-plugin-react-perf'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const reactPerformanceReactCompilerConfig: FixedLinterConfig = {
  plugins: {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- Caused by the absence of types.
    'react-perf': reactPerformancePlugin,
  },

  // OFF as the compiler memoizes the values passed as props
  rules: {
    'react-perf/jsx-no-jsx-as-prop': [OFF],
    'react-perf/jsx-no-new-array-as-prop': [OFF],
    'react-perf/jsx-no-new-function-as-prop': [OFF],
    'react-perf/jsx-no-new-object-as-prop': [OFF],
  },
}
