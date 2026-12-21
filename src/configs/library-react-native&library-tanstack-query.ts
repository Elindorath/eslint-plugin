import { mergeConfigs } from '../configMerger.ts'

import { perfectionistReactNativeTanstackQueryConfig } from './plugins/perfectionist/library-react-native&library-tanstack-query.ts'


export const libraryReactNativeLibraryTanstackQueryConfig = mergeConfigs(
  perfectionistReactNativeTanstackQueryConfig
)
