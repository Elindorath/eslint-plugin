import { mergeConfigs } from '../configMerger.ts'

import { jestDomConfig } from './plugins/jest-dom/library-jest-dom.ts'


export const libraryJestDomConfig = mergeConfigs(
  jestDomConfig
)
