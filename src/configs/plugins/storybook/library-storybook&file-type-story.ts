import storybookPlugin from 'eslint-plugin-storybook'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const storybookStoryConfig: FixedLinterConfig = {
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
    'storybook/await-interactions': [ERROR],
    'storybook/context-in-play-function': [ERROR],
    'storybook/csf-component': [ERROR],
    'storybook/default-exports': [ERROR],
    'storybook/hierarchy-separator': [ERROR],
    'storybook/meta-inline-properties': [ERROR, {
      // Default value
      csfVersion: 3,
    }],
    'storybook/no-redundant-story-name': [ERROR],
    'storybook/no-renderer-packages': [ERROR],
    'storybook/no-stories-of': [ERROR],
    // OFF as a title in the meta keeps the sidebar and the story ids independent of the file paths
    'storybook/no-title-property-in-meta': [OFF],
    'storybook/prefer-pascal-case': [ERROR],
    'storybook/story-exports': [ERROR],
    'storybook/use-storybook-expect': [ERROR],
    'storybook/use-storybook-testing-library': [ERROR],
  },
}
