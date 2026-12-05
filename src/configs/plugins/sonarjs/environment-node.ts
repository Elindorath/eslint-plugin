import sonarJsPlugin from 'eslint-plugin-sonarjs'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


export const sonarJsNodeConfig: FixedLinterConfig = {
  plugins: {
    sonarjs: sonarJsPlugin,
  },

  rules: {
    'sonarjs/cors': [ERROR],
    'sonarjs/encryption-secure-mode': [ERROR],
    'sonarjs/file-permissions': [ERROR],
    'sonarjs/hashing': [ERROR],
    'sonarjs/no-os-command-from-path': [ERROR],
    'sonarjs/no-weak-cipher': [ERROR],
    'sonarjs/no-weak-keys': [ERROR],
    'sonarjs/publicly-writable-directories': [ERROR],
    'sonarjs/unverified-certificate': [ERROR],
    'sonarjs/unverified-hostname': [ERROR],
    'sonarjs/weak-ssl': [ERROR],
  },
}
