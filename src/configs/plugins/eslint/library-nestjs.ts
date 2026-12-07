import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const eslintNestjsConfig: FixedLinterConfig = {
  rules: {
    'new-cap': [ERROR, {
      // Configured value, as decorators are capitalized functions
      capIsNew: false,
      capIsNewExceptionPattern: '',
      capIsNewExceptions: [],
      newIsCap: true,
      newIsCapExceptionPattern: '',
      newIsCapExceptions: [],
      properties: true,
    }],
  },
}
