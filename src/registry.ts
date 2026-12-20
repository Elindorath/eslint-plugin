import { REGISTRY } from './registryEntries.ts'

import type { FixedLinterConfig } from './types.ts'


type Axes = {
  environment: Environment[];
  fileType: FileType;
  language: Language;
  library: Library[];
  sourceType: SourceType;
  syntax: Syntax[];
}

type Environment = 'browser' | 'native' | 'node'

// Source and test mirror the main and test code SonarJS tells apart
type FileType = 'declaration' | 'entrypoint' | 'executable' | 'package-json' | 'source' | 'story' | 'test' | 'test-support' | 'tooling'

type Language = 'css' | 'javascript' | 'json5' | 'json' | 'jsonc' | 'markdown'

type Library =
  | 'aws'
  | 'drizzle'
  | 'eslint-plugin'
  | 'i18next'
  | 'jest'
  | 'jest-dom'
  | 'jest-extended'
  | 'nestjs'
  | 'nestjs-swagger'
  | 'postgresql'
  | 'react'
  | 'react-compiler'
  | 'react-native'
  | 'storybook'
  | 'tanstack-query'
  | 'vitest'
  | 'zod'

/**
 * An entry applies when every value it names is active. `terms` holds the axis values a
 * configuration is written for: one for a main effect, several for a
 * configuration that only makes sense where its axes meet.
 */
type RegistryEntry = {
  config: FixedLinterConfig;
  layout: boolean;
  terms: RegistryTerms;
}

type RegistryTerms = {
  environment?: Environment[];
  fileType?: FileType[];
  language?: Language[];
  library?: Library[];
  sourceType?: SourceType[];
  syntax?: Syntax[];
}

type SourceType = 'commonjs' | 'module'

type Syntax = 'jsx' | 'typescript'

export {
  listRegisteredConfigs,
  selectConfigs,
}

function isEntryActive(terms: RegistryTerms, axes: Axes) {
  const isLanguageActive = terms.language?.includes(axes.language) ?? true
  const isSourceTypeActive = terms.sourceType?.includes(axes.sourceType) ?? true
  const isFileTypeActive = terms.fileType?.includes(axes.fileType) ?? true

  if (!isLanguageActive || !isSourceTypeActive || !isFileTypeActive) {
    return false
  }

  return isSetActive(terms.syntax, axes.syntax)
    && isSetActive(terms.environment, axes.environment)
    && isSetActive(terms.library, axes.library)
}

function isSetActive<Value>(termValues: Value[] | undefined, activeValues: Value[]) {
  return termValues?.every((termValue) => {
    return activeValues.includes(termValue)
  }) ?? true
}

function listRegisteredConfigs(): FixedLinterConfig[] {
  return REGISTRY.map((entry) => {
    return entry.config
  })
}

/** Selects every configuration whose axis values are all active, in registry order. */
function selectConfigs(axes: Axes, hasLayout: boolean): FixedLinterConfig[] {
  return REGISTRY
    .filter((entry) => {
      return (!entry.layout || hasLayout) && isEntryActive(entry.terms, axes)
    })
    .map((entry) => {
      return entry.config
    })
}

export type { Axes, RegistryEntry }
