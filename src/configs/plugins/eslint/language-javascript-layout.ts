import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintJavascriptLayoutConfig: FixedLinterConfig = {
  rules: {
    'unicode-bom': [ERROR, 'never'],
  },
}
