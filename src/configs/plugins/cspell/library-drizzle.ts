import cspellPlugin from '@cspell/eslint-plugin'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { cspellJavascriptConfig } from './language-javascript.ts'


export const cspellDrizzleConfig: FixedLinterConfig = {
  plugins: {
    '@cspell': cspellPlugin,
  },

  rules: {
    '@cspell/spellchecker': getRuleConfigOverride('@cspell/spellchecker', cspellJavascriptConfig, {
      cspell: {
        // Configured value, as drizzle names its operators and column types after SQL, such as `ilike` or `tsvector`
        dictionaries: ['sql'],
        flagWords: [],
        ignoreWords: [],
        // Configured value, with the PostgreSQL terms the SQL dictionary lacks
        words: ['plpgsql', 'unaccent'],
      },
    }),
  },
}
