import path from 'node:path'
import process from 'node:process'

import typescript from 'typescript'

import { getDocumentationUrlRuleEntry } from './configs/plugins/eslint-plugin/library-eslint-plugin.ts'
import { getTypescriptResolvers } from './configs/plugins/import-x/syntax-typescript.ts'
import { rewriteRule, toRecord, writeRuleOption, writeSetting } from './configWriters.ts'
import { OFF } from './constants.ts'

import type { WrittenTargets } from './configWriters.ts'
import type { FixedLinterConfig, FixedRulesRecord } from './types.ts'


/** Where the configurations read the project from. */
type ProjectSources = {

  /**
   * The directory holding the project's `package.json`, relative to the working directory, which it
   * defaults to. `import.meta.dirname` keeps the configuration independent of where ESLint runs.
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
const DOCUMENTATION_URL_RULE = 'eslint-plugin/require-meta-docs-url'
const INJECTABLE_SOURCES = { option: 'src', rule: '@darraghor/nestjs-typed/injectable-should-be-provided' }
const MODULE_SOURCES = { option: 'src', rule: 'import-x/no-unused-modules' }
const PACKAGE_DIRECTORY = { option: 'packageDir', rule: 'import-x/no-extraneous-dependencies' }
const PARSER_PROJECT_OPTION = 'project'
const STORYBOOK_PACKAGE = { option: 'packageJsonLocation', rule: 'storybook/no-uninstalled-addons' }
const RESOLVER_SETTING = 'import-x/resolver-next'
const UNREACHABLE_RULE = 'no-unreachable'

const SOURCE_WRITES: WrittenTargets = {
  parserOptions: [PARSER_PROJECT_OPTION],
  ruleOptions: [INJECTABLE_SOURCES, MODULE_SOURCES, PACKAGE_DIRECTORY, STORYBOOK_PACKAGE],
  rules: [DOCUMENTATION_URL_RULE, UNREACHABLE_RULE],
  ruleSelectors: [],
  settings: [{ key: RESOLVER_SETTING }],
}

export {
  applyProjectSources,
  resolveProjectSources,
  SOURCE_WRITES,
}

export type {
  ProjectSources,
  ResolvedSources,
}

/** Points the rules, parser and resolvers reading the project at the group's sources. */
function applyProjectSources(config: FixedLinterConfig, sources: ResolvedSources): FixedLinterConfig {
  const withRoot = (config.rules === undefined) ? config : { ...config, rules: writeRootOptions(config.rules, sources.root) }

  return isTypescriptConfig(config) ? applyTsconfig(withRoot, sources.tsconfig) : withRoot
}

function applyTsconfig(config: FixedLinterConfig, tsconfig: string): FixedLinterConfig {
  return {
    ...config,
    languageOptions: {
      ...config.languageOptions,
      parserOptions: { ...toRecord(config.languageOptions?.parserOptions), [PARSER_PROJECT_OPTION]: tsconfig },
    },
    ...(config.settings?.[RESOLVER_SETTING] !== undefined && {
      settings: writeSetting(config.settings, undefined, { key: RESOLVER_SETTING, value: getTypescriptResolvers(tsconfig) }),
    }),
    // The compiler already fails on unreachable code
    ...(config.rules !== undefined && readAllowUnreachableCode(tsconfig) === false && {
      rules: rewriteRule(config.rules, UNREACHABLE_RULE, () => {
        return [OFF]
      }),
    }),
  }
}

// Only the configurations for TypeScript give the parser a TypeScript configuration
function isTypescriptConfig(config: FixedLinterConfig) {
  return toRecord(config.languageOptions?.parserOptions)?.[PARSER_PROJECT_OPTION] !== undefined
}

// An unreadable configuration reads as unset
function readAllowUnreachableCode(tsconfigPath: string): boolean | undefined {
  const result = typescript.readConfigFile(tsconfigPath, (filePath) => {
    return typescript.sys.readFile(filePath)
  })

  return (result.error === undefined)
    ? typescript.parseJsonConfigFileContent(result.config, typescript.sys, path.dirname(tsconfigPath)).options.allowUnreachableCode
    : undefined
}

function resolveProjectSources(declared: ProjectSources): ResolvedSources {
  const root = path.resolve(process.cwd(), declared.root ?? '.')

  return { root, tsconfig: path.resolve(root, declared.tsconfig ?? DEFAULT_TSCONFIG) }
}

function writeRootOptions(rules: FixedRulesRecord, root: string): FixedRulesRecord {
  const withPackageDirectory = writeRuleOption(rules, PACKAGE_DIRECTORY.rule, { option: PACKAGE_DIRECTORY.option, value: root })
  const withSources = writeRuleOption(withPackageDirectory, MODULE_SOURCES.rule, { option: MODULE_SOURCES.option, value: [root] })
  const withInjectableSources = writeRuleOption(withSources, INJECTABLE_SOURCES.rule, { option: INJECTABLE_SOURCES.option, value: [root] })
  const withStorybookPackage = writeRuleOption(withInjectableSources, STORYBOOK_PACKAGE.rule, { option: STORYBOOK_PACKAGE.option, value: path.join(root, 'package.json') })

  // The entry is replaced rather than spread, as spreading its options would read the package before ESLint resolves them
  return rewriteRule(withStorybookPackage, DOCUMENTATION_URL_RULE, ([severity]) => {
    return getDocumentationUrlRuleEntry(severity, root)
  })
}
