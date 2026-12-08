import securityPlugin from 'eslint-plugin-security'

import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const securityTypescriptConfig: FixedLinterConfig = {
  plugins: {
    security: securityPlugin,
  },

  rules: {
    // OFF as `sonarjs/slow-regex` replaces it, without reporting linear expressions
    'security/detect-unsafe-regex': [OFF],
  },
}
