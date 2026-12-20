#! /usr/bin/env node

import process from 'node:process'

import { configs } from '../src/configs.ts'
import { OFF } from '../src/constants.ts'
import { defineProject } from '../src/defineProject.ts'
import type { ProjectDeclaration } from '../src/defineProject.ts'
import type { Axes } from '../src/registry.ts'

import type { Rule } from 'eslint'

/**
 * A typescript-eslint rule extending a core rule understands TypeScript where the core rule doesn't,
 * so the core rule must be off wherever TypeScript is linted. A deprecated one hands the check back
 * to the core rule. Each axis value is tried on its own, so that a configuration turning a core rule
 * back on is caught even where another axis would hide it.
 */

type AxisValueSet<Value extends string> = { [Key in Value]: true }

// Keyed by value, so that type checking fails when an axis gains a value missing here
const ENVIRONMENTS: AxisValueSet<Axes['environment'][number]> = { browser: true, native: true, node: true }
const FILE_TYPES: AxisValueSet<Axes['fileType']> = { 'declaration': true, 'entrypoint': true, 'executable': true, 'package-json': true, 'source': true, 'story': true, 'test': true, 'test-support': true, 'tooling': true }
const LIBRARIES: AxisValueSet<Axes['library'][number]> = {
  'aws': true,
  'drizzle': true,
  'eslint-plugin': true,
  'i18next': true,
  'jest': true,
  'jest-dom': true,
  'jest-extended': true,
  'nestjs': true,
  'nestjs-swagger': true,
  'postgresql': true,
  'react': true,
  'react-compiler': true,
  'react-native': true,
  'storybook': true,
  'tanstack-query': true,
  'vitest': true,
  'zod': true,
}
const SOURCE_TYPES: AxisValueSet<Axes['sourceType']> = { commonjs: true, module: true }
const SYNTAXES: Array<Axes['syntax']> = [['typescript'], ['jsx', 'typescript']]

const AXIS_CHOICES: Array<Array<Partial<Axes>>> = [
  listValues(ENVIRONMENTS).map((environment) => {
    return { environment: [environment] }
  }),
  listValues(FILE_TYPES).map((fileType) => {
    return { fileType }
  }),
  [{ library: [] }, ...listValues(LIBRARIES).map((library) => {
    return { library: [library] }
  })],
  listValues(SOURCE_TYPES).map((sourceType) => {
    return { sourceType }
  }),
  SYNTAXES.map((syntax) => {
    return { syntax }
  }),
]

const typescriptRules = configs['syntax-typescript'].plugins?.['@typescript-eslint']?.rules ?? {}
const coreRuleIds = Object.entries(typescriptRules).flatMap(([ruleName, rule]) => {
  return listExtendedCoreRuleIds(ruleName, rule)
})

const declarations = AXIS_CHOICES.reduce<ProjectDeclaration[]>((combinedDeclarations, choices) => {
  return combineDeclarations(combinedDeclarations, choices)
}, [{}])

const failures = new Map(declarations.flatMap((declaration) => {
  return findActiveCoreRuleIds(declaration).map((coreRuleId): [string, string] => {
    return [coreRuleId, `'${coreRuleId}' is on next to its typescript-eslint version, in ${JSON.stringify(declaration)}`]
  })
}))

for (const failure of failures.values()) {
  console.log(failure)
}

if (failures.size > 0) {
  console.log(`\n${failures.size} core rules on in TypeScript files`)
  process.exitCode = 1
} else {
  console.log(`${coreRuleIds.length} core rules off wherever their typescript-eslint version applies`)
}

function combineDeclarations(partialDeclarations: ProjectDeclaration[], choices: Array<Partial<Axes>>) {
  return partialDeclarations.flatMap((declaration) => {
    return choices.map((choice) => {
      return { ...declaration, ...choice }
    })
  })
}

function findActiveCoreRuleIds(declaration: ProjectDeclaration) {
  const [config] = defineProject(declaration)

  return coreRuleIds.filter((coreRuleId) => {
    const [severity] = config.rules?.[coreRuleId] ?? [OFF]

    return severity !== OFF
  })
}

// typescript-eslint names the core rule one of its rules extends in `meta.docs.extendsBaseRule`
function listExtendedCoreRuleIds(ruleName: string, rule: Rule.RuleModule): string[] {
  const { deprecated, docs: documentation } = rule.meta ?? {}

  if (deprecated !== undefined || documentation === undefined || !('extendsBaseRule' in documentation)) {
    return []
  }

  if (documentation.extendsBaseRule === true) {
    return [ruleName]
  }

  return typeof documentation.extendsBaseRule === 'string' ? [documentation.extendsBaseRule] : []
}

function listValues<Value extends string>(values: AxisValueSet<Value>) {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- `Object.keys` loses the keys a record is typed by
  return Object.keys(values) as Value[]
}
