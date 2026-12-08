#! /usr/bin/env node

import process from 'node:process'
import { isDeepStrictEqual } from 'node:util'

import { configs } from '../src/configs.ts'
import type { FixedLinterConfig } from '../src/types.ts'

/**
 * A configuration named `a&b` is selected after `a` and `b`, and carries only what they lack. A rule
 * it sets to the value every part already gives it is redundant, and puts back that value over the
 * configurations selected in between.
 */

const COMBINATION_SEPARATOR = '&'
// The project configurations are lists, and never a part of a combination
const configsByName = new Map(Object.entries(configs).filter((entry): entry is [string, FixedLinterConfig] => {
  const [, config] = entry

  return !Array.isArray(config)
}))

const failures = [...configsByName]
  .filter(([name]) => {
    return name.includes(COMBINATION_SEPARATOR)
  })
  .flatMap(([name, config]) => {
    return findRedundantRuleIds(name, config).map((ruleId) => {
      return `${name}: '${ruleId}' repeats the value of its parts`
    })
  })

for (const failure of failures) {
  console.log(failure)
}

if (failures.length > 0) {
  console.log(`\n${failures.length} redundant rule entries`)
  process.exitCode = 1
} else {
  console.log('Every combination carries only what its parts lack')
}

function findRedundantRuleIds(name: string, config: FixedLinterConfig) {
  const parts = name.split(COMBINATION_SEPARATOR)
    .map((partName) => {
      return configsByName.get(partName)
    })
    .filter((part) => {
      return part !== undefined
    })

  return Object.entries(config.rules ?? {})
    .filter(([ruleId, value]) => {
      const partValues = parts
        .map((part) => {
          return part.rules?.[ruleId]
        })
        .filter((partValue) => {
          return partValue !== undefined
        })

      return partValues.length > 0 && partValues.every((partValue) => {
        return isDeepStrictEqual(partValue, value)
      })
    })
    .map(([ruleId]) => {
      return ruleId
    })
}
