import { rewriteRule, toRecord, writeSetting } from './configWriters.ts'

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

export { applyProjectTargets }

export type { ProjectTargets }

function applyProjectTargets(config: FixedLinterConfig, targets: ProjectTargets): FixedLinterConfig {
  const queries = toBrowserslistQueries(targets)

  return {
    ...config,
    ...(config.rules !== undefined && queries.length > 0 && {
      rules: rewriteRule(config.rules, 'unicorn/no-unnecessary-polyfills', ([severity, firstOption, ...restOptions]) => {
        return [severity, { ...toRecord(firstOption), targets: queries }, ...restOptions]
      }),
    }),
    ...(config.settings?.n !== undefined && targets.node !== undefined && {
      settings: writeSetting(config.settings, 'n', { key: 'version', value: `>=${targets.node}` }),
    }),
  }
}

// A polyfill is unnecessary only when every version from the oldest one supports what it adds
function toBrowserslistQueries({ browsers = [], node }: ProjectTargets): string[] {
  return [...[browsers].flat(), ...((node === undefined) ? [] : [`node >= ${node}`])]
}
