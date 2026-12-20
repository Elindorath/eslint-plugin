import perfectionistPlugin from 'eslint-plugin-perfectionist'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig } from '../../../utilities.ts'

import { perfectionistJavascriptConfig } from './language-javascript.ts'


// The functions of drizzle building a table, which `names.tableFunctions` replaces
const DRIZZLE_TABLE_FUNCTIONS = ['gelTable', 'mysqlTable', 'pgTable', 'singlestoreTable', 'sqliteTable']

const [, ...objectOptions] = getRuleConfig('perfectionist/sort-objects', perfectionistJavascriptConfig)

const TABLE_COLUMNS_SELECTOR = buildTableColumnsSelector(`(${DRIZZLE_TABLE_FUNCTIONS.join('|')})`)

// The columns of a table keep the order they have in the database
const tableColumnsOption = {
  type: 'unsorted',
  useConfigurationIf: {
    matchesAstSelector: TABLE_COLUMNS_SELECTOR,
  },
}

const perfectionistDrizzleConfig: FixedLinterConfig = {
  plugins: {
    perfectionist: perfectionistPlugin,
  },

  rules: {
    // The first configuration matching an object applies
    'perfectionist/sort-objects': [ERROR, tableColumnsOption, ...objectOptions],
  },
}

// The second argument of a function building a table holds its columns
function buildTableColumnsSelector(functionsPattern: string) {
  return `CallExpression[callee.name=/^${functionsPattern}$/] > ObjectExpression.arguments:nth-child(2)`
}

export {
  buildTableColumnsSelector,
  perfectionistDrizzleConfig,
  TABLE_COLUMNS_SELECTOR,
  tableColumnsOption,
}
