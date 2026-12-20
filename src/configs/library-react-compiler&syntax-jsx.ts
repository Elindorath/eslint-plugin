import { mergeConfigs } from '../configMerger.ts'

import { reactPerformanceReactCompilerConfig } from './plugins/react-perf/library-react-compiler&syntax-jsx.ts'


export const libraryReactCompilerSyntaxJsxConfig = mergeConfigs(
  reactPerformanceReactCompilerConfig
)
