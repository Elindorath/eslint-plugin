import { rewriteRule, toRecord, writeSetting } from './configWriters.ts'

import type { WrittenTargets } from './configWriters.ts'
import type { FixedLinterConfig } from './types.ts'


/**
 * The environments the project runs in, for the rules that tell what they support. Left out, those
 * rules read the Browserslist configuration and the `engines` of the closest `package.json`.
 */
type ProjectTargets = {

  /** Browserslist queries for the browsers the project supports. */
  browsers?: string | string[];

  /** The oldest Node.js version the project supports, such as `20.11`. */
  node?: string;
}

const NODE_SETTINGS = 'n'
const POLYFILLS_RULE = 'unicorn/no-unnecessary-polyfills'

// `n` reads its version from its settings, which only the Node.js environment carries
const TARGET_WRITES: WrittenTargets = {
  parserOptions: [],
  ruleOptions: [],
  rules: [POLYFILLS_RULE],
  settings: [{ key: NODE_SETTINGS }],
}

export {
  applyProjectTargets,
  TARGET_WRITES,
}

export type { ProjectTargets }

function applyProjectTargets(config: FixedLinterConfig, targets: ProjectTargets): FixedLinterConfig {
  const queries = toBrowserslistQueries(targets)

  return {
    ...config,
    ...(config.rules !== undefined && queries.length > 0 && {
      rules: rewriteRule(config.rules, POLYFILLS_RULE, ([severity, firstOption, ...restOptions]) => {
        return [severity, { ...toRecord(firstOption), targets: queries }, ...restOptions]
      }),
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
