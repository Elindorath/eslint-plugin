import { createRequire } from 'node:module'

import { builtinRules } from 'eslint/use-at-your-own-risk'

import type { Linter, Rule } from 'eslint'
import type { JSONSchema4 } from 'json-schema'


/** `ajv` is loaded without its types, so its surface is narrowed to what this file uses */
type AjvInstance = SchemaValidator & {
  addMetaSchema: (schema: object) => void;
}

type RuleOptionsFailure = {
  message: string;
  ruleId: string;
}

type SchemaValidator = {
  errors: ValidationError[];
  validate: (schema: JSONSchema4, value: unknown) => boolean;
}

type ValidationError = {
  dataPath: string;
  message?: string;
}

// ESLint's own copy of `ajv`, so that rule options are validated by the version ESLint validates them with
const requireFromEslint = createRequire(import.meta.resolve('eslint/package.json'))
// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-unsafe-type-assertion -- Constructor exported by `ajv`, see `AjvInstance`
const Ajv = requireFromEslint('ajv') as new (options: object) => AjvInstance
// eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- A JSON schema, see `AjvInstance`
const draft04MetaSchema = requireFromEslint('ajv/lib/refs/json-schema-draft-04.json') as object

const NOT_FOUND_INDEX = -1
const RULE_ID_SEPARATOR_LENGTH = 1
const RULE_SEVERITY_LENGTH = 1
const NO_OPTIONS_SCHEMA = { maxItems: 0, minItems: 0, type: 'array' } as const

const ajv = createAjv()

export function validateRuleOptions(pluginConfig: Linter.Config): RuleOptionsFailure[] {
  const plugins = pluginConfig.plugins ?? {}

  return Object.entries(pluginConfig.rules ?? {})
    .map(([ruleId, ruleConfig]) => {
      return getRuleOptionsFailure(ruleId, ruleConfig, plugins)
    })
    .filter((failure) => {
      return failure !== undefined
    })
}

// Same instance options as `eslint/lib/shared/ajv`, so that what passes here is what ESLint accepts
function createAjv(): SchemaValidator {
  const instance = new Ajv({
    schemaId: 'auto',
    meta: false,
    // eslint-disable-next-line unicorn/name-replacements -- Option name defined by `ajv`
    missingRefs: 'ignore',
    useDefaults: true,
    validateSchema: false,
    verbose: true,
  })

  instance.addMetaSchema(draft04MetaSchema)

  return instance
}

function getRule(ruleId: string, plugins: NonNullable<Linter.Config['plugins']>): Rule.RuleModule | undefined {
  const separatorIndex = ruleId.lastIndexOf('/')

  if (separatorIndex === NOT_FOUND_INDEX) {
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- Currently the only way to get the core rules
    return builtinRules.get(ruleId)
  }

  const pluginName = ruleId.slice(0, separatorIndex)

  /*
   * The index signature makes the guard look redundant to the type system, but a rule id may name
   * a plugin the configuration doesn't carry
   */
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- See comment above
  const pluginRules = Object.hasOwn(plugins, pluginName) ? plugins[pluginName].rules : undefined
  const rule = pluginRules?.[ruleId.slice(separatorIndex + RULE_ID_SEPARATOR_LENGTH)]

  return typeof rule === 'object' ? rule : undefined
}

function getRuleOptionsFailure(
  ruleId: string,
  ruleConfig: Linter.RuleEntry | undefined,
  plugins: NonNullable<Linter.Config['plugins']>
): RuleOptionsFailure | undefined {
  const rule = getRule(ruleId, plugins)
  const schema = rule === undefined ? undefined : getRuleOptionsSchema(rule)

  // `useDefaults` makes `ajv` write into what it validates, and `structuredClone` preserves `Infinity`
  if (
    schema === undefined
    || !Array.isArray(ruleConfig)
    || ajv.validate(schema, structuredClone(ruleConfig.slice(RULE_SEVERITY_LENGTH)))
  ) {
    return undefined
  }

  const [firstError] = ajv.errors

  return {
    ruleId,
    message: `options${firstError.dataPath} ${firstError.message ?? 'is invalid'}`,
  }
}

// Mirrors `getRuleOptionsSchema` in `eslint/lib/config/config`
function getRuleOptionsSchema(rule: Rule.RuleModule): JSONSchema4 | undefined {
  const schema = rule.meta?.schema

  if (schema === undefined) {
    return { ...NO_OPTIONS_SCHEMA }
  }

  // `schema: false` opts the rule out of option validation
  if (schema === false || typeof schema !== 'object') {
    return undefined
  }

  if (Array.isArray(schema)) {
    return schema.length > 0
      ? { items: schema, maxItems: schema.length, minItems: 0, type: 'array' }
      : { ...NO_OPTIONS_SCHEMA }
  }

  return schema
}

export type { RuleOptionsFailure }
