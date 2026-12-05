import { mergeConfigs } from '../configMerger.ts'

import { eslintReactJsxConfig } from './plugins/eslint-react/syntax-jsx.ts'
import { jsxA11yConfig } from './plugins/jsx-a11y/syntax-jsx.ts'
import { perfectionistJsxConfig } from './plugins/perfectionist/syntax-jsx.ts'
import { reactConfig } from './plugins/react/syntax-jsx.ts'
import { reactPerformanceConfig } from './plugins/react-perf/syntax-jsx.ts'
import { sonarJsJsxConfig } from './plugins/sonarjs/syntax-jsx.ts'


export const syntaxJsxConfig = mergeConfigs(
  eslintReactJsxConfig,
  jsxA11yConfig,
  perfectionistJsxConfig,
  reactConfig,
  reactPerformanceConfig,
  sonarJsJsxConfig,
  {
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  }
)
