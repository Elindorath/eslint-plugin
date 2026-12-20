import { rewriteRule, toRecord, writeSetting } from './configWriters.ts'

import type { WrittenTargets } from './configWriters.ts'
import type { FixedLinterConfig, FixedRulesRecord } from './types.ts'


type Platform = 'darwin' | 'linux' | 'win32'

/**
 * The environments the project runs in, for the rules that tell what they support. Left out, those
 * rules read the Browserslist configuration and the `engines` of the closest `package.json`.
 */
type ProjectTargets = {

  /** Browserslist queries for the browsers the project supports. */
  browsers?: string | string[];

  /** The oldest Node.js version the project supports, such as `20.11`. */
  node?: string;

  /**
   * The operating systems the project supports, which its `package.json` scripts must run on. Left out,
   * scripts are checked on every one, and the install scripts and `prepare` of a published package on
   * the ones its `os` field allows.
   */
  platforms?: Platform[];
}

const NODE_SETTINGS = 'n'
const POLYFILLS_RULE = 'unicorn/no-unnecessary-polyfills'
const PORTABLE_SCRIPTS_RULE = 'package-json/no-nonportable-scripts'

// `n` reads its version from its settings, which only the Node.js environment carries
const TARGET_WRITES: WrittenTargets = {
  parserOptions: [],
  ruleOptions: [],
  rules: [POLYFILLS_RULE, PORTABLE_SCRIPTS_RULE],
  ruleSelectors: [],
  settings: [{ key: NODE_SETTINGS }],
}

export {
  applyProjectTargets,
  TARGET_WRITES,
}

export type { ProjectTargets }

function applyProjectTargets(config: FixedLinterConfig, targets: ProjectTargets): FixedLinterConfig {
  const queries = toBrowserslistQueries(targets)
  const { platforms = [] } = targets

  return {
    ...config,
    ...(config.rules !== undefined && {
      rules: writeRuleTargets(config.rules, queries, platforms),
    }),
    ...(config.settings?.[NODE_SETTINGS] !== undefined && targets.node !== undefined && {
      settings: writeSetting(config.settings, NODE_SETTINGS, { key: 'version', value: `>=${targets.node}` }),
    }),
  }
}

// A polyfill is unnecessary only when every version from the oldest one supports what it adds
function toBrowserslistQueries({ browsers = [], node }: ProjectTargets): string[] {
  return [...[browsers].flat(), ...((node === undefined) ? [] : [`node >= ${node}`])]
}

// An empty list is left out, so that the rules keep reading the project
function writeRuleTargets(rules: FixedRulesRecord, queries: string[], platforms: Platform[]): FixedRulesRecord {
  const withQueries = queries.length > 0
    ? rewriteRule(rules, POLYFILLS_RULE, ([severity, firstOption, ...restOptions]) => {
        return [severity, { ...toRecord(firstOption), targets: queries }, ...restOptions]
      })
    : rules

  return platforms.length > 0
    ? rewriteRule(withQueries, PORTABLE_SCRIPTS_RULE, ([severity, firstOption, ...restOptions]) => {
        return [severity, { ...toRecord(firstOption), platforms }, ...restOptions]
      })
    : withQueries
}
