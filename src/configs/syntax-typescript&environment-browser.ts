import { mergeConfigs } from '../configMerger.ts'

import { sonarJsBrowserTypescriptConfig } from './plugins/sonarjs/syntax-typescript&environment-browser.ts'


export const syntaxTypescriptEnvironmentBrowserConfig = mergeConfigs(
  sonarJsBrowserTypescriptConfig
)
