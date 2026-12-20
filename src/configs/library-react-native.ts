import { mergeConfigs } from '../configMerger.ts'

import { listenersReactNativeConfig } from './plugins/listeners/library-react-native.ts'
import { perfectionistReactNativeConfig } from './plugins/perfectionist/library-react-native.ts'
import { sonarJsReactNativeConfig } from './plugins/sonarjs/library-react-native.ts'


export const libraryReactNativeConfig = mergeConfigs(
  listenersReactNativeConfig,
  perfectionistReactNativeConfig,
  sonarJsReactNativeConfig
)
