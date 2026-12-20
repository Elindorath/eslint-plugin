import { fixupPluginRules } from '@eslint/compat'
import reactPlugin from 'eslint-plugin-react'

import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfigOverride } from '../../../utilities.ts'

import { FORBIDDEN_COMPONENT_PROPS, reactConfig } from './syntax-jsx.ts'


// React Native components that take a `style` prop: a component styles them from the inside, as it styles DOM elements on the web
const STYLED_COMPONENTS = [
  'ActivityIndicator',
  'Animated.FlatList',
  'Animated.Image',
  'Animated.ScrollView',
  'Animated.SectionList',
  'Animated.Text',
  'Animated.View',
  'FlatList',
  'Image',
  'ImageBackground',
  'KeyboardAvoidingView',
  'Pressable',
  'RefreshControl',
  'ScrollView',
  'SectionList',
  'Switch',
  'Text',
  'TextInput',
  'TouchableHighlight',
  'TouchableOpacity',
  'View',
  'VirtualizedList',
]

export const reactReactNativeConfig: FixedLinterConfig = {
  plugins: {
    react: fixupPluginRules(reactPlugin),
  },

  rules: {
    'react/forbid-component-props': getRuleConfigOverride('react/forbid-component-props', reactConfig, {
      forbid: FORBIDDEN_COMPONENT_PROPS.map((forbidden) => {
        return forbidden.propName === 'style' ? { ...forbidden, allowedFor: STYLED_COMPONENTS } : forbidden
      }),
    }),
  },
}
