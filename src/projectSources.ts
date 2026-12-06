import path from 'node:path'
import process from 'node:process'

import { getDocumentationUrlRuleEntry } from './configs/plugins/eslint-plugin/library-eslint-plugin.ts'
import { getTypescriptResolvers } from './configs/plugins/import-x/syntax-typescript.ts'
import { rewriteRule, toRecord, writeRuleOption, writeSetting } from './configWriters.ts'

import type { FixedLinterConfig, FixedRulesRecord } from './types.ts'


/** Where the configurations read the project from. */
type ProjectSources = {

  /**
   * The directory holding the project's `package.json`. A relative path starts from the root the
   * group inherits, the working directory at the top of the declaration.
   */
  root?: string;

  /** The TypeScript configuration, relative to `root`. Defaults to the `tsconfig.json` of `root`. */
  tsconfig?: string;
}

type ResolvedSources = {
  root: string;
  tsconfig: string;
}

const DEFAULT_TSCONFIG = 'tsconfig.json'
const RESOLVER_SETTING = 'import-x/resolver-next'

export {
  applyProjectSources,
  getWorkingDirectorySources,
  isSameSources,
  resolveProjectSources,
}

export type {
  ProjectSources,
  ResolvedSources,
}

/** Points the rules, parser and resolvers reading the project at the group's sources. */
function applyProjectSources(config: FixedLinterConfig, sources: ResolvedSources): FixedLinterConfig {
  const parserOptions = toRecord(config.languageOptions?.parserOptions)
  // Only the configurations for TypeScript give the parser a TypeScript configuration
  const isTypescript = parserOptions?.project !== undefined

  return {
    ...config,
    ...(isTypescript && {
      languageOptions: { ...config.languageOptions, parserOptions: { ...parserOptions, project: sources.tsconfig } },
    }),
    ...(isTypescript && config.settings?.[RESOLVER_SETTING] !== undefined && {
      settings: writeSetting(config.settings, undefined, { key: RESOLVER_SETTING, value: getTypescriptResolvers(sources.tsconfig) }),
    }),
    ...(config.rules !== undefined && {
      rules: writeRootOptions(config.rules, sources.root),
    }),
  }
}

function getWorkingDirectorySources(): ResolvedSources {
  const root = process.cwd()

  return { root, tsconfig: path.resolve(root, DEFAULT_TSCONFIG) }
}

function isSameSources(left: ResolvedSources, right: ResolvedSources) {
  return left.root === right.root && left.tsconfig === right.tsconfig
}

// A group that moves the root looks for the TypeScript configuration in it
function resolveProjectSources(inherited: ResolvedSources, declared: ProjectSources): ResolvedSources {
  if (declared.root === undefined) {
    return {
      root: inherited.root,
      tsconfig: (declared.tsconfig === undefined) ? inherited.tsconfig : path.resolve(inherited.root, declared.tsconfig),
    }
  }

  const root = path.resolve(inherited.root, declared.root)

  return { root, tsconfig: path.resolve(root, declared.tsconfig ?? DEFAULT_TSCONFIG) }
}

function writeRootOptions(rules: FixedRulesRecord, root: string): FixedRulesRecord {
  const withPackageDirectory = writeRuleOption(rules, 'import-x/no-extraneous-dependencies', { option: 'packageDir', value: root })
  const withSources = writeRuleOption(withPackageDirectory, 'import-x/no-unused-modules', { option: 'src', value: [root] })

  // The entry is replaced rather than spread, as spreading its options would read the package before ESLint resolves them
  return rewriteRule(withSources, 'eslint-plugin/require-meta-docs-url', ([severity]) => {
    return getDocumentationUrlRuleEntry(severity, root)
  })
}
