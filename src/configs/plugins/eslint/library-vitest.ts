import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintVitestConfig: FixedLinterConfig = {
  rules: {
    'no-empty-pattern': [ERROR, {
      // Configured value, as a vitest fixture using its second argument must destructure its first: `async ({}, { onCleanup }) => {}`
      allowObjectPatternsAsParameters: true,
    }],
  },
}
