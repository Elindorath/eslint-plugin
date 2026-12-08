import cspellPlugin from '@cspell/eslint-plugin'

import { postgresqlWords } from '../../../dictionaries/postgresql.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { cspellJavascriptConfig } from './language-javascript.ts'


export const cspellPostgresqlConfig: FixedLinterConfig = {
  plugins: {
    '@cspell': cspellPlugin,
  },

  rules: {
    '@cspell/spellchecker': getRuleConfigOverride('@cspell/spellchecker', cspellJavascriptConfig, {
      cspell: {
        // Configured value, as PostgreSQL names its functions, types and extensions, such as `unaccent` or `plpgsql`
        dictionaries: ['postgresql', 'sql'],
        // Configured value, generated from the PostgreSQL sources by `scripts/generate-postgresql-dictionary.ts`
        dictionaryDefinitions: [{ name: 'postgresql', words: postgresqlWords }],
        flagWords: [],
        ignoreWords: [],
        words: [],
      },
    }),
  },
}
