import nestjsTypedPlugin from '@darraghor/eslint-plugin-nestjs-typed'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'

import type { ESLint } from 'eslint'


export const nestjsTypedTestConfig: FixedLinterConfig = {
  plugins: {
    /*
     * The plugin is typed with `@typescript-eslint/utils`, whose plugin shape differs from the one
     * ESLint declares. Rebuilding the object instead would break the single instance the
     * configurations share.
     */
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- See comment above
    '@darraghor/nestjs-typed': nestjsTypedPlugin.plugin as unknown as ESLint.Plugin,
  },

  rules: {
    // OFF as the rule leaves test files out of the modules it reads, so a controller or provider declared in a test is never found
    '@darraghor/nestjs-typed/injectable-should-be-provided': [OFF],
  },
}
