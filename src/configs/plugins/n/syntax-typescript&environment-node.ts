import nPlugin from 'eslint-plugin-n'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { nNodeConfig, nSettings } from './environment-node.ts'


export const nTypescriptNodeConfig: FixedLinterConfig = {
  plugins: {
    n: nPlugin,
  },

  settings: {
    n: {
      ...nSettings,
      tryExtensions: ['.js', '.ts', '.json'],
      typescriptExtensionMap: [
        ['.ts', '.ts'],
        ['.tsx', '.tsx'],
        ['.cts', '.cts'],
        ['.mts', '.mts'],
      ],
    },
  },

  /* ----- Rules ----- */
  rules: {
    'n/file-extension-in-import': getRuleConfigOverride('n/file-extension-in-import', nNodeConfig, undefined, {
      '.ts': 'always',
    }),
    'n/hashbang': getRuleConfigOverride('n/hashbang', nNodeConfig, {
      executableMap: {
        '.js': 'node',
        '.ts': 'tsx',
      },
    }),
    'n/no-missing-import': getRuleConfigOverride('n/no-missing-import', nNodeConfig, {
      ignoreTypeImport: true,
    }),
    'n/no-unpublished-import': getRuleConfigOverride('n/no-unpublished-import', nNodeConfig, {
      ignoreTypeImport: true,
    }),
    // OFF as `@typescript-eslint/no-shadow` replaces it
    'no-shadow': [OFF],
  },
}
