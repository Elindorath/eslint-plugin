import storybookPlugin from 'eslint-plugin-storybook'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const storybookStoryTypescriptConfig: FixedLinterConfig = {
  plugins: {
    /*
     * The rules are built with `@typescript-eslint/utils`, whose rule shape differs from the one
     * ESLint declares: a readonly `meta.defaultOptions` and its own `create` context type.
     * Rebuilding the object instead would break the single instance the configurations share.
     */
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- See comment above
    storybook: storybookPlugin as unknown as ESLint.Plugin,
  },

  rules: {
    'storybook/meta-satisfies-type': [ERROR],
  },
}
