import jsxA11yPlugin from 'eslint-plugin-jsx-a11y'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig, FixedRulesRecord } from '../../../types.ts'

import { jsxA11yConfig } from './syntax-jsx.ts'


// React Native takes `role` and `aria-*` props with their ARIA meaning
const ARIA_PROP_RULES = new Set([
  'jsx-a11y/aria-props',
  'jsx-a11y/aria-proptypes',
  'jsx-a11y/aria-role',
  'jsx-a11y/no-aria-hidden-on-focusable',
  'jsx-a11y/role-supports-aria-props',
])

export const jsxA11yReactNativeConfig: FixedLinterConfig = {
  plugins: {
    'jsx-a11y': jsxA11yPlugin,
  },

  // OFF as they check DOM elements and HTML attributes, which React Native doesn't render
  rules: Object.keys(jsxA11yConfig.rules ?? {})
    .filter((rule) => {
      return !ARIA_PROP_RULES.has(rule)
    })
    .reduce<FixedRulesRecord>((rules, rule) => {
      return { ...rules, [rule]: [OFF] }
    }, {}),
}
