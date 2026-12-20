import path from 'node:path'
import process from 'node:process'

import storybookPlugin from 'eslint-plugin-storybook'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const storybookToolingConfig: FixedLinterConfig = {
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
    'storybook/no-uninstalled-addons': [ERROR, {
      ignore: [],
      packageJsonLocation: path.resolve(process.cwd(), 'package.json'),
    }],
  },
}
