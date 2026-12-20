import { isPlainObject } from 'is-what'

import type { UnknownRecord } from 'type-fest'

import type { FixedRulesRecord, RuleSeverityAndOptions } from './types.ts'


type Settings = { [key: string]: unknown; }

/** What a project setting writes into, which the shipped configurations together must carry. */
type WrittenTargets = {
  parserOptions: string[];
  ruleOptions: Array<{ option: string; rule: string; }>;
  rules: string[];
  ruleSelectors: Array<{ rule: string; selector: string; }>;
  settings: Array<{ key: string; namespace?: string; }>;
}

const FIRST_OPTION_INDEX = 1

export {
  rewriteRule,
  toRecord,
  writeRuleOption,
  writeRuleSelector,
  writeSetting,
}

export type {
  Settings,
  WrittenTargets,
}

// A rule absent from the configuration stays absent
function rewriteRule(rules: FixedRulesRecord, ruleId: string, rewrite: (entry: RuleSeverityAndOptions) => RuleSeverityAndOptions): FixedRulesRecord {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- The index signature hides that the rule may be absent
  return Object.hasOwn(rules, ruleId) ? { ...rules, [ruleId]: rewrite(rules[ruleId]) } : rules
}

function toRecord(value: unknown): UnknownRecord | undefined {
  return isPlainObject(value) ? { ...value } : undefined
}

// Only a rule whose first option is an object has named options to write into
function writeRuleOption(rules: FixedRulesRecord, ruleId: string, { option, value }: { option: string; value: unknown; }): FixedRulesRecord {
  return rewriteRule(rules, ruleId, (entry) => {
    const firstOption = toRecord(entry[FIRST_OPTION_INDEX])

    if (firstOption === undefined) {
      return entry
    }

    const [severity, , ...restOptions] = entry

    return [severity, { ...firstOption, [option]: value }, ...restOptions]
  })
}

// Rewrites the selector of the option perfectionist applies to the objects that selector matches
function writeRuleSelector(rules: FixedRulesRecord, ruleId: string, { selector, value }: { selector: string; value: string; }): FixedRulesRecord {
  return rewriteRule(rules, ruleId, ([severity, ...options]) => {
    return [severity, ...options.map((option) => {
      const record = toRecord(option)
      const condition = toRecord(record?.useConfigurationIf)

      return (condition?.matchesAstSelector === selector)
        ? { ...record, useConfigurationIf: { ...condition, matchesAstSelector: value } }
        : option
    })]
  })
}

// A setting without namespace is a top-level key, as some plugins prefix their settings instead of nesting them
function writeSetting(settings: Settings, namespace: string | undefined, { key, value }: { key: string; value: unknown; }): Settings {
  if (namespace === undefined) {
    return { ...settings, [key]: value }
  }

  return {
    ...settings,
    [namespace]: { ...toRecord(settings[namespace]), [key]: value },
  }
}
