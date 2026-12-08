import { OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintDeclarationConfig: FixedLinterConfig = {
  rules: {
    // OFF as a declaration file describes the exports of a module it doesn't write
    'no-restricted-exports': [OFF],
  },
}
