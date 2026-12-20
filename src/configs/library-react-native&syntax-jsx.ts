import { mergeConfigs } from '../configMerger.ts'

import { jsxA11yReactNativeConfig } from './plugins/jsx-a11y/library-react-native&syntax-jsx.ts'
import { reactReactNativeConfig } from './plugins/react/library-react-native&syntax-jsx.ts'
import { reactNativeConfig } from './plugins/react-native/library-react-native&syntax-jsx.ts'
import { reactNativeA11yConfig } from './plugins/react-native-a11y/library-react-native&syntax-jsx.ts'


export const libraryReactNativeSyntaxJsxConfig = mergeConfigs(
  jsxA11yReactNativeConfig,
  reactReactNativeConfig,
  reactNativeConfig,
  reactNativeA11yConfig
)
