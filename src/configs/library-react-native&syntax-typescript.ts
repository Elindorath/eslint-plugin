import { mergeConfigs } from '../configMerger.ts'

import { typescriptReactNativeConfig } from './plugins/typescript-eslint/library-react-native&syntax-typescript.ts'


export const libraryReactNativeSyntaxTypescriptConfig = mergeConfigs(
  typescriptReactNativeConfig
)
