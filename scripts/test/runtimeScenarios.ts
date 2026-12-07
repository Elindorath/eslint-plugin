import type { configs } from '../../src/configs.ts'
import type { defineProject } from '../../src/defineProject.ts'

import type { Linter } from 'eslint'
import type { Except } from 'type-fest'


// Whether each listed rule is enabled for the file
type ExpectedRules = { [filePath: string]: { [ruleId: string]: 'off' | 'on'; }; }

type PluginExports = {
  configs: typeof configs;
  defineProject: typeof defineProject;
}

type RuntimeScenario = {
  // Paths are relative to the fixture directory
  files: { [filePath: string]: string; };
  getConfig: (pluginExports: PluginExports) => ScenarioConfig[];
  expectedRules?: ExpectedRules;
}

// Exported configurations write rule entries as plain arrays
type ScenarioConfig = Except<Linter.Config, 'rules'> & { rules?: { [ruleId: string]: unknown; }; }

const JAVASCRIPT = `import { readFile } from 'node:fs/promises'

export async function readJson(filePath) {
  const content = await readFile(filePath, 'utf8')

  return JSON.parse(content)
}
`

const COMMONJS = `const { readFile } = require('node:fs/promises')

async function readJson(filePath) {
  const content = await readFile(filePath, 'utf8')

  return JSON.parse(content)
}

module.exports = { readJson }
`

const TYPESCRIPT = `type User = {
  id: number;
  name: string;
}

export function getUserName(user: User): string {
  return user.name
}
`

/* eslint-disable unicorn/no-incorrect-template-string-interpolation -- JSX expressions, not interpolations */
const JSX = `import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button type="button" onClick={() => { setCount(count + 1) }}>
      {count}
    </button>
  )
}
`

const TSX = `import { useState } from 'react'

type CounterProps = {
  initialCount: number;
}

export function Counter({ initialCount }: CounterProps) {
  const [count, setCount] = useState(initialCount)

  return (
    <button type="button" onClick={() => { setCount(count + 1) }}>
      {count}
    </button>
  )
}
`

/* eslint-enable unicorn/no-incorrect-template-string-interpolation */

const JEST = `import { getUserName } from './example'

describe('getUserName', () => {
  let user

  beforeEach(() => {
    user = { id: 1, name: 'Ada' }
  })

  afterEach(() => {
    user = undefined
  })

  it('returns the name', () => {
    expect(getUserName(user)).toBe('Ada')
  })
})
`

const VITEST = `import { describe, expect, it, vi } from 'vitest'

import { getUserName } from './example'

describe(getUserName, () => {
  it('should return the name', () => {
    const log = vi.fn<(message: string) => void>()

    log(getUserName({ id: 1, name: 'Ada' }))

    expect(log).toHaveBeenCalledExactlyOnceWith('Ada')
  })
})
`

const STYLESHEET = `.button {
  color: red;
  padding: 1rem;
}
`

const JSON_DOCUMENT = `{
  "name": "example",
  "version": "1.0.0"
}
`

const JSONC = `{
  // A comment
  "name": "example"
}
`

const JSON5 = `{
  // A comment
  name: 'example',
}
`

const MARKDOWN = `# Example

Some text.

\`\`\`ts
const answer = 42
\`\`\`
`

// `eslint-plugin/require-meta-docs-url` reads `repository` when the configuration is loaded
const PACKAGE_JSON = `{
  "name": "example",
  "version": "1.0.0",
  "repository": "github:example/example",
  "type": "module"
}
`

// A package of the monorepo is read only through its own TypeScript configuration
const TSCONFIG = JSON.stringify({
  compilerOptions: {
    allowJs: true,
    jsx: 'preserve',
    module: 'Preserve',
    strict: true,
    target: 'ESNext',
  },
  exclude: ['monorepo/packages'],
})

// The compiler fails on unreachable code with this, so `defineProject` turns `no-unreachable` off
const STRICT_TSCONFIG = JSON.stringify({
  compilerOptions: {
    allowUnreachableCode: false,
    module: 'Preserve',
    strict: true,
    target: 'ESNext',
  },
})

const TEST_FILES = '**/*.test.ts'

/**
 * Together, these scenarios enable every rule an exported configuration enables. Files sharing a
 * directory need distinct basenames, as TypeScript keeps only one of `example.ts` and `example.tsx`.
 */
const runtimeScenarios: { [scenarioName: string]: RuntimeScenario; } = {
  'commonjs': {
    files: { 'commonjs/example.cjs': COMMONJS },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({ environment: ['node'], files: ['**/*.cjs'], sourceType: 'commonjs' })
    },
  },
  'css': {
    files: { 'css/example.css': STYLESHEET },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({ files: ['**/*.css'], language: 'css', layout: true })
    },
  },
  'javascript': {
    files: { 'javascript/example.js': JAVASCRIPT },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({ files: ['**/*.js'] })
    },
  },
  'json': {
    files: { 'json/example.json': JSON_DOCUMENT },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({ files: ['**/*.json'], language: 'json', layout: true })
    },
  },
  'json5': {
    files: { 'json5/example.json5': JSON5 },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({ files: ['**/*.json5'], language: 'json5', layout: true })
    },
  },
  'jsonc': {
    files: { 'jsonc/example.jsonc': JSONC },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({ files: ['**/*.jsonc'], language: 'jsonc', layout: true })
    },
  },
  'libraries': {
    // The test override gets a full configuration, which keeps the declaration's rules
    expectedRules: {
      'libraries/example.test.ts': { '@typescript-eslint/no-magic-numbers': 'off', 'jest/padding-around-all': 'on', 'sonarjs/assertions-in-tests': 'on' },
      'libraries/example.ts': { '@typescript-eslint/no-magic-numbers': 'off' },
    },
    files: {
      'libraries/Counter.tsx': TSX,
      'libraries/example.test.ts': JEST,
      'libraries/example.ts': TYPESCRIPT,
    },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({
        environment: ['browser', 'node'],
        files: ['**/*.ts', '**/*.tsx'],
        layout: true,
        library: ['aws', 'eslint-plugin', 'i18next', 'jest', 'react', 'tanstack-query'],
        overrides: [{ files: [TEST_FILES], fileType: 'test' }],
        rules: { '@typescript-eslint/no-magic-numbers': ['off'] },
        syntax: ['typescript', 'jsx'],
      })
    },
  },
  'markdown': {
    files: { 'markdown/README.md': MARKDOWN },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({ files: ['**/*.md'], language: 'markdown' })
    },
  },
  'monorepo': {
    files: {
      'monorepo/packages/app/src/example.ts': TYPESCRIPT,
      'monorepo/src/example.ts': TYPESCRIPT,
    },
    // Each package declares its own project, as its own configuration file would
    getConfig: (pluginExports) => {
      return [
        ...pluginExports.defineProject({
          environment: ['node'],
          files: ['monorepo/src/**/*.ts'],
          syntax: ['typescript'],
        }),
        ...pluginExports.defineProject({
          environment: ['node'],
          files: ['monorepo/packages/app/**/*.ts'],
          project: { root: 'monorepo/packages/app', targets: { browsers: 'defaults', node: '22' } },
          syntax: ['typescript'],
        }),
      ]
    },
  },
  'project-eslint-plugin': {
    files: {
      'project-eslint-plugin/package.json': PACKAGE_JSON,
      'project-eslint-plugin/README.md': MARKDOWN,
      'project-eslint-plugin/scripts/build.ts': TYPESCRIPT,
      'project-eslint-plugin/src/example.ts': TYPESCRIPT,
    },
    getConfig: (pluginExports) => {
      return pluginExports.configs['project-eslint-plugin']
    },
  },
  'project-react': {
    files: {
      'project-react/src/Counter.tsx': TSX,
      'project-react/src/example.test.ts': JEST,
      'project-react/webpack.config.js': COMMONJS,
    },
    getConfig: (pluginExports) => {
      return pluginExports.configs['project-react']
    },
  },
  'project-react-native': {
    files: {
      'project-react-native/src/Counter.tsx': TSX,
      'project-react-native/src/example.test.ts': JEST,
    },
    getConfig: (pluginExports) => {
      return pluginExports.configs['project-react-native']
    },
  },
  'react-javascript': {
    files: { 'react-javascript/Counter.jsx': JSX },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({
        environment: ['browser'],
        files: ['**/*.jsx'],
        library: ['react'],
        syntax: ['jsx'],
      })
    },
  },
  'vitest': {
    // jest-dom and jest-extended come along, with the rule Vitest supersedes turned off
    expectedRules: {
      'vitest/example.test.ts': {
        '@typescript-eslint/unbound-method': 'off',
        'jest-dom/prefer-in-document': 'on',
        'jest-extended/prefer-to-have-been-called-once': 'off',
        'vitest/expect-expect': 'on',
        'vitest/padding-around-all': 'on',
        'vitest/unbound-method': 'on',
      },
    },
    files: {
      'vitest/example.test.ts': VITEST,
      'vitest/example.ts': TYPESCRIPT,
    },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({
        environment: ['node'],
        files: ['**/*.ts'],
        layout: true,
        library: ['vitest'],
        overrides: [{ files: [TEST_FILES], fileType: 'test' }],
        syntax: ['typescript'],
      })
    },
  },
}

// Written at the root of the fixture directory, which stands for a consumer project
const projectFiles = {
  'monorepo/packages/app/package.json': PACKAGE_JSON,
  'monorepo/packages/app/tsconfig.json': STRICT_TSCONFIG,
  'package.json': PACKAGE_JSON,
  'tsconfig.json': TSCONFIG,
}

export { projectFiles, runtimeScenarios }

export type { ExpectedRules, PluginExports, RuntimeScenario }
