import vitestPlugin from '@vitest/eslint-plugin'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { typescriptConfig } from '../typescript-eslint/syntax-typescript.ts'


export const vitestTypescriptConfig: FixedLinterConfig = {
  plugins: {
    vitest: vitestPlugin,
  },

  /* ----- Settings ----- */
  settings: {
    // Lets the rules read types, which 'vitest/valid-title' needs to accept a function title
    vitest: {
      typecheck: true,
    },
  },

  /* ----- Rules ----- */
  rules: {
    'vitest/prefer-describe-function-title': [ERROR],
    'vitest/prefer-vi-mocked': [ERROR],
    'vitest/require-mock-type-parameters': [ERROR, {
      checkImportFunctions: false,
    }],
    // OFF as it is superseded by the 'vitest/unbound-method' rule
    // eslint-disable-next-line perfectionist/sort-objects -- TODO: Replace this when we find a way to express linked rules
    '@typescript-eslint/unbound-method': [OFF],
    'vitest/unbound-method': getRuleConfig('@typescript-eslint/unbound-method', typescriptConfig),
  },
}
