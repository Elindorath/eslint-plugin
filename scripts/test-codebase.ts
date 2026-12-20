#! /usr/bin/env node

import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

import { isPlainObject } from 'is-what'

import type { WrittenTargets } from '../src/configWriters.ts'
import { NAME_KNOBS } from '../src/projectNames.ts'
import { SOURCE_WRITES } from '../src/projectSources.ts'
import { TARGET_WRITES } from '../src/projectTargets.ts'
import { listRegisteredConfigs } from '../src/registry.ts'


/*
 * The settings `defineProject` exposes name the rules, options and settings they write into by hand.
 * A dependency renaming one would leave a setting silently writing into nothing, so both directions are
 * checked: every target must exist, and every rule a configuration marks as belonging to the
 * project must be reachable through a setting.
 */
const PROJECT_MARKER = 'per project basis'
const PLUGIN_CONFIGURATIONS_DIRECTORY = path.resolve(import.meta.dirname, '../src/configs/plugins')
const FIRST_OPTION_INDEX = 1
const NEXT_LINE_OFFSET = 1
const SINGLE_FAILURE_COUNT = 1

/** Only what this check reads, so the exported configurations can keep their own shapes. */
type InspectedConfig = {
  languageOptions?: { [key: string]: unknown; };
  rules?: { [key: string]: unknown; };
  settings?: { [key: string]: unknown; };
}

// The configurations `defineProject` writes into, before any project setting reaches them
const flatConfigs: InspectedConfig[] = listRegisteredConfigs()

const projectWrites: Array<[string, WrittenTargets]> = [
  ...Object.entries(NAME_KNOBS).map(([knobName, knob]): [string, WrittenTargets] => {
    const ruleSelectors = knob.selectors.map(({ selector, rule }) => {
      return { selector, rule }
    })

    return [`names.${knobName}`, { parserOptions: [], ruleOptions: knob.rules, rules: [], ruleSelectors, settings: knob.settings }]
  }),
  ['root and tsconfig', SOURCE_WRITES],
  ['targets', TARGET_WRITES],
]

const failures = [...findUnreachableTargets(), ...(await findUnexposedMarkedRules())]

if (failures.length > 0) {
  for (const failure of failures) {
    console.log(failure)
  }

  console.log(`\n${failures.length} project setting${failures.length > SINGLE_FAILURE_COUNT ? 's' : ''} out of reach`)
  process.exitCode = 1
} else {
  console.log(`${projectWrites.length} project settings, every target reachable`)
}

// A marker sits directly above what it describes, a rule entry or a key inside `settings`
function findFollowingRuleId(lines: string[], markerIndex: number) {
  const following = lines[markerIndex + NEXT_LINE_OFFSET] ?? ''
  const ruleId = (/^\s*'(?<ruleId>[^']+)': \[/u).exec(following)?.groups?.ruleId

  return ruleId === undefined ? [] : [ruleId]
}

async function findUnexposedMarkedRules() {
  const targetedRuleIds = new Set(Object.values(NAME_KNOBS).flatMap((knob) => {
    return knob.rules.map(({ rule }) => {
      return rule
    })
  }))

  const markedRuleIds = await readMarkedRuleIds()

  return markedRuleIds
    .filter((ruleId) => {
      return !targetedRuleIds.has(ruleId)
    })
    .map((ruleId) => {
      return `'${ruleId}' is marked as belonging to the project but no project setting targets it`
    })
}

function findUnreachableTargets() {
  return projectWrites.flatMap(([settingName, writes]) => {
    const unreachableParserOptions = writes.parserOptions
      .filter((option) => {
        return !isParserOptionConfigured(option)
      })
      .map((option) => {
        return `${settingName}: no configuration gives the parser the '${option}' option`
      })

    const unreachableRules = writes.rules
      .filter((ruleId) => {
        return !isRuleConfigured(ruleId)
      })
      .map((ruleId) => {
        return `${settingName}: no configuration sets '${ruleId}'`
      })

    const unreachableRuleOptions = writes.ruleOptions
      .filter(({ option, rule }) => {
        return !isRuleOptionConfigured(rule, option)
      })
      .map(({ option, rule }) => {
        return `${settingName}: no configured '${rule}' carries the '${option}' option`
      })

    const unreachableRuleSelectors = writes.ruleSelectors
      .filter(({ selector, rule }) => {
        return !isRuleSelectorConfigured(rule, selector)
      })
      .map(({ selector, rule }) => {
        return `${settingName}: no configured '${rule}' carries an option applied to '${selector}'`
      })

    const unreachableSettings = writes.settings
      .filter(({ key, namespace }) => {
        return !isSettingConfigured(namespace, key)
      })
      .map(({ key, namespace = '(top level)' }) => {
        return `${settingName}: no configuration sets '${key}' under the '${namespace}' settings`
      })

    return [...unreachableParserOptions, ...unreachableRules, ...unreachableRuleOptions, ...unreachableRuleSelectors, ...unreachableSettings]
  })
}

function isParserOptionConfigured(option: string) {
  return flatConfigs.some((config) => {
    const parserOptions = config.languageOptions?.parserOptions

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- See the comment in `isRuleOptionConfigured`
    return isPlainObject(parserOptions) && Object.hasOwn(parserOptions, option)
  })
}

function isRuleConfigured(ruleId: string) {
  return flatConfigs.some((config) => {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- See the comment in `isRuleOptionConfigured`
    return config.rules !== undefined && Object.hasOwn(config.rules, ruleId)
  })
}

function isRuleOptionConfigured(ruleId: string, option: string) {
  return flatConfigs.some((config) => {
    const entry = config.rules?.[ruleId]
    const firstOption = Array.isArray(entry) ? entry[FIRST_OPTION_INDEX] : undefined

    /*
     * The index signature makes the second check look redundant to the type system, which is
     * exactly what this verifies: whether the option is really there
     */
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- See comment above
    return isPlainObject(firstOption) && Object.hasOwn(firstOption, option)
  })
}

function isRuleSelectorConfigured(ruleId: string, selector: string) {
  return flatConfigs.some((config) => {
    const entry = config.rules?.[ruleId]
    const options: unknown[] = Array.isArray(entry) ? entry.slice(FIRST_OPTION_INDEX) : []

    return options.some((option) => {
      return isPlainObject(option) && isPlainObject(option.useConfigurationIf) && option.useConfigurationIf.matchesAstSelector === selector
    })
  })
}

function isSettingConfigured(namespace: string | undefined, key: string) {
  return flatConfigs.some((config) => {
    const namespaceSettings = namespace === undefined ? config.settings : config.settings?.[namespace]

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- See the comment above
    return isPlainObject(namespaceSettings) && Object.hasOwn(namespaceSettings, key)
  })
}

async function readMarkedRuleIds() {
  const fileNames = await readPluginConfigFileNames()
  const contents = await Promise.all(fileNames.map(async (fileName) => {
    return readFile(fileName, 'utf8')
  }))

  return contents.flatMap((content) => {
    return readMarkedRuleIdsFromLines(content.split('\n'))
  })
}

function readMarkedRuleIdsFromLines(lines: string[]) {
  return lines.flatMap((line, index) => {
    return line.includes(PROJECT_MARKER) ? findFollowingRuleId(lines, index) : []
  })
}

async function readPluginConfigFileNames() {
  const entries = await readdir(PLUGIN_CONFIGURATIONS_DIRECTORY, { recursive: true, withFileTypes: true })

  return entries
    .filter((entry) => {
      return entry.isFile() && entry.name.endsWith('.ts')
    })
    .map((entry) => {
      return path.join(entry.parentPath, entry.name)
    })
}
