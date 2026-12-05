import { mergeConfigs } from '../../configMerger.ts'

import { fileTypeTestConfig } from '../file-type-test.ts'
import { languageJavascriptConfig } from '../language-javascript.ts'
import { libraryJestSyntaxTypescriptConfig } from '../library-jest&syntax-typescript.ts'
import { syntaxTypescriptFileTypeTestConfig } from '../syntax-typescript&file-type-test.ts'


export const overrideJestTestsConfig = mergeConfigs(
  languageJavascriptConfig,
  fileTypeTestConfig,
  libraryJestSyntaxTypescriptConfig,
  syntaxTypescriptFileTypeTestConfig,
  {
    files: ['**/*.test.{ts,tsx}'],
  }
)
