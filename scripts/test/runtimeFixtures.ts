// The contents of the files the runtime scenarios lint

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

const DECLARATION = `declare const BUILD_VERSION: string
`

const TOOL_CONFIGURATION = `import { defineConfig } from 'vitest/config'

export default defineConfig({ test: { globals: false } })
`

const STORY = `import type { Meta, StoryObj } from '@storybook/react-vite'

import { Counter } from './Counter'

const meta = {
  component: Counter,
  title: 'Counter',
} satisfies Meta<typeof Counter>

export default meta

type Story = StoryObj<typeof Counter>

export const Primary: Story = { args: { initialCount: 1 } }
`

const STORYBOOK_CONFIGURATION = `import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  addons: [],
  framework: '@storybook/react-vite',
  stories: ['../**/*.stories.tsx'],
}

export default config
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

export {
  COMMONJS,
  DECLARATION,
  JAVASCRIPT,
  JEST,
  JSON5,
  JSON_DOCUMENT,
  JSONC,
  JSX,
  MARKDOWN,
  PACKAGE_JSON,
  STORY,
  STORYBOOK_CONFIGURATION,
  STRICT_TSCONFIG,
  STYLESHEET,
  TOOL_CONFIGURATION,
  TSCONFIG,
  TSX,
  TYPESCRIPT,
  VITEST,
}
