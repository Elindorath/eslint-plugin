import { mergeConfigs } from '../configMerger.ts'

import { cspellPostgresqlConfig } from './plugins/cspell/library-postgresql.ts'


export const libraryPostgresqlConfig = mergeConfigs(
  cspellPostgresqlConfig
)
