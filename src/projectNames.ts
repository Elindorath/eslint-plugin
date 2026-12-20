import { buildTableColumnsSelector, TABLE_COLUMNS_SELECTOR } from './configs/plugins/perfectionist/library-drizzle.ts'
import { writeRuleOption, writeRuleSelector, writeSetting } from './configWriters.ts'

import type { Settings } from './configWriters.ts'
import type { FixedLinterConfig, FixedRulesRecord } from './types.ts'


type DeclaredKnob = {
  knob: NameKnob;
  value: unknown;
}

type NameKnob = {
  // A pattern is joined into a regular expression, a verbatim value is written as declared
  format: 'pattern' | 'verbatim';
  rules: Array<{ option: string; rule: string; }>;
  // A selector option is rewritten from the pattern the declared names form
  selectors: Array<{ build: (pattern: string) => string; rule: string; selector: string; }>;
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
  tableFunctions?: string[];
  touchableComponents?: string[];
  translationFunctions?: string[];
}

const COMPONENTS = 'components'
const CONTROL_HAS_ASSOCIATED_LABEL = 'jsx-a11y/control-has-associated-label'
const LABEL_HAS_ASSOCIATED_CONTROL = 'jsx-a11y/label-has-associated-control'

const NAME_KNOBS: { [key: string]: NameKnob; } = {
  polymorphicPropName: {
    format: 'verbatim',
    rules: [],
    selectors: [],
    settings: [{ key: 'polymorphicPropName', namespace: 'jsx-a11y' }],
  },
  anchorComponents: {
    format: 'verbatim',
    rules: [
      { option: COMPONENTS, rule: 'jsx-a11y/anchor-has-content' },
      { option: COMPONENTS, rule: 'jsx-a11y/anchor-is-valid' },
    ],
    selectors: [],
    settings: [],
  },
  componentElements: {
    format: 'verbatim',
    rules: [],
    selectors: [],
    settings: [{ key: COMPONENTS, namespace: 'jsx-a11y' }],
  },
  controlComponents: {
    format: 'verbatim',
    rules: [
      { option: 'controlComponents', rule: CONTROL_HAS_ASSOCIATED_LABEL },
      { option: 'controlComponents', rule: LABEL_HAS_ASSOCIATED_CONTROL },
    ],
    selectors: [],
    settings: [],
  },
  effectHooks: {
    format: 'pattern',
    rules: [{ option: 'additionalHooks', rule: '@eslint-react/exhaustive-deps' }],
    selectors: [],
    settings: [{ key: 'additionalEffectHooks', namespace: 'react-hooks' }],
  },
  headingComponents: {
    format: 'verbatim',
    rules: [{ option: COMPONENTS, rule: 'jsx-a11y/heading-has-content' }],
    selectors: [],
    settings: [],
  },
  hooks: {
    format: 'pattern',
    rules: [{ option: 'additionalHooks', rule: '@eslint-react/rules-of-hooks' }],
    selectors: [],
    settings: [],
  },
  imageComponents: {
    format: 'verbatim',
    rules: [
      { option: 'img', rule: 'jsx-a11y/alt-text' },
      { option: COMPONENTS, rule: 'jsx-a11y/img-redundant-alt' },
    ],
    selectors: [],
    settings: [],
  },
  inputComponents: {
    format: 'verbatim',
    rules: [{ option: 'inputComponents', rule: 'jsx-a11y/autocomplete-valid' }],
    selectors: [],
    settings: [],
  },
  internalImports: {
    format: 'pattern',
    rules: [],
    selectors: [],
    settings: [{ key: 'import-x/internal-regex' }],
  },
  invertableComponents: {
    format: 'verbatim',
    rules: [{ option: 'invertableComponents', rule: 'react-native-a11y/has-valid-accessibility-ignores-invert-colors' }],
    selectors: [],
    settings: [],
  },
  labelAttributes: {
    format: 'verbatim',
    rules: [
      { option: 'labelAttributes', rule: CONTROL_HAS_ASSOCIATED_LABEL },
      { option: 'labelAttributes', rule: LABEL_HAS_ASSOCIATED_CONTROL },
    ],
    selectors: [],
    settings: [],
  },
  labelComponents: {
    format: 'verbatim',
    rules: [{ option: 'labelComponents', rule: LABEL_HAS_ASSOCIATED_CONTROL }],
    selectors: [],
    settings: [],
  },
  styleSheetObjectNames: {
    format: 'verbatim',
    rules: [],
    selectors: [],
    settings: [{ key: 'react-native/style-sheet-object-names' }],
  },
  tableFunctions: {
    format: 'pattern',
    rules: [],
    selectors: [{ selector: TABLE_COLUMNS_SELECTOR, build: buildTableColumnsSelector, rule: 'perfectionist/sort-objects' }],
    settings: [],
  },
  touchableComponents: {
    format: 'verbatim',
    rules: [{ option: 'touchables', rule: 'react-native-a11y/has-accessibility-props' }],
    selectors: [],
    settings: [],
  },
  translationFunctions: {
    format: 'verbatim',
    rules: [
      { option: 'functionNames', rule: 'react-i18n/no-dynamic-translation-keys' },
      { option: 'functionNames', rule: 'react-i18n/no-missing-interpolation-keys' },
    ],
    selectors: [],
    settings: [],
  },
}

export {
  applyProjectNames,
  NAME_KNOBS,
}

export type { ProjectNames }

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

function writeKnobRules(rules: FixedRulesRecord, { knob, value }: DeclaredKnob): FixedRulesRecord {
  const withOptions = knob.rules.reduce((written, { option, rule }) => {
    return writeRuleOption(written, rule, { option, value })
  }, rules)

  // A selector is built from a pattern, which a declared list of names always gives
  if (typeof value !== 'string') {
    return withOptions
  }

  return knob.selectors.reduce((written, { selector, build, rule }) => {
    return writeRuleSelector(written, rule, { selector, value: build(value) })
  }, withOptions)
}

function writeKnobSettings(settings: Settings, { knob, value }: DeclaredKnob): Settings {
  return knob.settings.reduce((written, { key, namespace }) => {
    return writeSetting(written, namespace, { key, value })
  }, settings)
}
