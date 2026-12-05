import globals from 'globals'

import { mergeConfigs } from '../configMerger.ts'

import { jestConfig } from './plugins/jest/library-jest.ts'
import { jestDomConfig } from './plugins/jest-dom/library-jest.ts'
import { jestExtendedConfig } from './plugins/jest-extended/library-jest.ts'


export const libraryJestConfig = mergeConfigs(
  jestConfig,
  jestDomConfig,
  jestExtendedConfig,
  {
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },
)
