import { isPlainObject } from 'is-what'

import type { UnknownRecord } from 'type-fest'

import type { FixedLinterConfig, FixedRulesRecord, RuleSeverityAndOptions } from './types.ts'


type DeclaredKnob = {
  knob: NameKnob;
  value: unknown;
}

type NameKnob = {
  // A pattern is joined into a regular expression, a verbatim value is written as declared
  format: 'pattern' | 'verbatim';
  rules: Array<{ option: string; rule: string; }>;
  // A setting without namespace is a top-level key, as some plugins prefix their settings instead of nesting them
  settings: Array<{ key: string; namespace?: string; }>;
}

/**
 * The names this repository cannot guess: what a codebase calls its own components, hooks,
 * functions and modules. A rule that doesn't know them reports nothing on them, so it looks configured while
 * covering nothing.
 */
type ProjectNames = {
  anchorComponents?: string[];
  componentElements?: { [key: string]: string; };
  controlComponents?: string[];
  effectHooks?: string[];
  headingComponents?: string[];
  hooks?: string[];
  imageComponents?: string[];
  inputComponents?: string[];
  internalImports?: string[];
  invertableComponents?: string[];
  labelAttributes?: string[];
  labelComponents?: string[];
  polymorphicPropName?: string;
  styleSheetObjectNames?: string[];
  touchableComponents?: string[];
  translationFunctions?: string[];
}

type Settings = { [key: string]: unknown; }

const COMPONENTS = 'components'
const CONTROL_HAS_ASSOCIATED_LABEL = 'jsx-a11y/control-has-associated-label'
const LABEL_HAS_ASSOCIATED_CONTROL = 'jsx-a11y/label-has-associated-control'
const FIRST_OPTION_INDEX = 1

const NAME_KNOBS: { [key: string]: NameKnob; } = {
  polymorphicPropName: {
    format: 'verbatim',
    rules: [],
    settings: [{ key: 'polymorphicPropName', namespace: 'jsx-a11y' }],
  },
  anchorComponents: {
    format: 'verbatim',
    rules: [
      { option: COMPONENTS, rule: 'jsx-a11y/anchor-has-content' },
      { option: COMPONENTS, rule: 'jsx-a11y/anchor-is-valid' },
    ],
    settings: [],
  },
  componentElements: {
    format: 'verbatim',
    rules: [],
    settings: [{ key: COMPONENTS, namespace: 'jsx-a11y' }],
  },
  controlComponents: {
    format: 'verbatim',
    rules: [
      { option: 'controlComponents', rule: CONTROL_HAS_ASSOCIATED_LABEL },
      { option: 'controlComponents', rule: LABEL_HAS_ASSOCIATED_CONTROL },
    ],
    settings: [],
  },
  effectHooks: {
    format: 'pattern',
    rules: [{ option: 'additionalHooks', rule: '@eslint-react/exhaustive-deps' }],
    settings: [{ key: 'additionalEffectHooks', namespace: 'react-hooks' }],
  },
  headingComponents: {
    format: 'verbatim',
    rules: [{ option: COMPONENTS, rule: 'jsx-a11y/heading-has-content' }],
    settings: [],
  },
  hooks: {
    format: 'pattern',
    rules: [{ option: 'additionalHooks', rule: '@eslint-react/rules-of-hooks' }],
    settings: [],
  },
  imageComponents: {
    format: 'verbatim',
    rules: [
      { option: 'img', rule: 'jsx-a11y/alt-text' },
      { option: COMPONENTS, rule: 'jsx-a11y/img-redundant-alt' },
    ],
    settings: [],
  },
  inputComponents: {
    format: 'verbatim',
    rules: [{ option: 'inputComponents', rule: 'jsx-a11y/autocomplete-valid' }],
    settings: [],
  },
  internalImports: {
    format: 'pattern',
    rules: [],
    settings: [{ key: 'import-x/internal-regex' }],
  },
  invertableComponents: {
    format: 'verbatim',
    rules: [{ option: 'invertableComponents', rule: 'react-native-a11y/has-valid-accessibility-ignores-invert-colors' }],
    settings: [],
  },
  labelAttributes: {
    format: 'verbatim',
    rules: [
      { option: 'labelAttributes', rule: CONTROL_HAS_ASSOCIATED_LABEL },
      { option: 'labelAttributes', rule: LABEL_HAS_ASSOCIATED_CONTROL },
    ],
    settings: [],
  },
  labelComponents: {
    format: 'verbatim',
    rules: [{ option: 'labelComponents', rule: LABEL_HAS_ASSOCIATED_CONTROL }],
    settings: [],
  },
  styleSheetObjectNames: {
    format: 'verbatim',
    rules: [],
    settings: [{ key: 'react-native/style-sheet-object-names' }],
  },
  touchableComponents: {
    format: 'verbatim',
    rules: [{ option: 'touchables', rule: 'react-native-a11y/has-accessibility-props' }],
    settings: [],
  },
  translationFunctions: {
    format: 'verbatim',
    rules: [
      { option: 'functionNames', rule: 'react-i18n/no-dynamic-translation-keys' },
      { option: 'functionNames', rule: 'react-i18n/no-missing-interpolation-keys' },
    ],
    settings: [],
  },
}

export {
  applyProjectNames,
  NAME_KNOBS,
}

export type {
  NameKnob,
  ProjectNames,
}

/**
 * Writes the declared names into the rules and settings that read them. A knob replaces the value
 * it targets rather than extending it: the defaults shipped here are guesses at common naming, and
 * a codebase that names its own is authoritative.
 */
function applyProjectNames(config: FixedLinterConfig, names: ProjectNames): FixedLinterConfig {
  const declared = Object.entries(names).flatMap((entry) => {
    return toDeclaredKnob(entry)
  })

  return {
    ...config,
    ...(config.rules !== undefined && {
      rules: declared.reduce((rules, knob) => {
        return writeKnobRules(rules, knob)
      }, config.rules),
    }),
    ...(config.settings !== undefined && {
      settings: declared.reduce((settings, knob) => {
        return writeKnobSettings(settings, knob)
      }, config.settings),
    }),
  }
}

function toDeclaredKnob([knobName, value]: [string, unknown]): DeclaredKnob[] {
  /*
   * The index signature makes the guard look redundant to the type system, but a declaration may
   * name something this version doesn't expose
   */
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- See comment above
  if (value === undefined || !Object.hasOwn(NAME_KNOBS, knobName)) {
    return []
  }

  const knob = NAME_KNOBS[knobName]

  return [{ knob, value: (knob.format === 'pattern') ? toPattern(value) : value }]
}

// The rules and settings reading these match a regular expression against a callee or a module name
function toPattern(value: unknown): string {
  return (Array.isArray(value) && value.length > 0) ? `(${value.map(String).join('|')})` : ''
}

function toRecord(value: unknown): UnknownRecord | undefined {
  return isPlainObject(value) ? { ...value } : undefined
}

function writeKnobRules(rules: FixedRulesRecord, { knob, value }: DeclaredKnob): FixedRulesRecord {
  return knob.rules.reduce((written, { option, rule }) => {
    return writeRuleOption(written, rule, { option, value })
  }, rules)
}

function writeKnobSettings(settings: Settings, { knob, value }: DeclaredKnob): Settings {
  return knob.settings.reduce((written, { key, namespace }) => {
    return writeSetting(written, namespace, { key, value })
  }, settings)
}

function writeRuleOption(rules: FixedRulesRecord, ruleId: string, { option, value }: { option: string; value: unknown; }): FixedRulesRecord {
  /*
   * The index signature makes the guard look redundant to the type system, but a rule a knob names
   * may be absent from the configuration it is written into
   */
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- See comment above
  if (!Object.hasOwn(rules, ruleId)) {
    return rules
  }

  const entry = rules[ruleId]
  const firstOption = toRecord(entry[FIRST_OPTION_INDEX])

  if (firstOption === undefined) {
    return rules
  }

  const [severity, , ...restOptions] = entry
  const rewritten: RuleSeverityAndOptions = [severity, { ...firstOption, [option]: value }, ...restOptions]

  return { ...rules, [ruleId]: rewritten }
}

function writeSetting(settings: Settings, namespace: string | undefined, { key, value }: { key: string; value: unknown; }): Settings {
  if (namespace === undefined) {
    return { ...settings, [key]: value }
  }

  return {
    ...settings,
    [namespace]: { ...toRecord(settings[namespace]), [key]: value },
  }
}
