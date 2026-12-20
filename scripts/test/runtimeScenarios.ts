import type { configs } from '../../src/configs.ts'
import type { defineProject } from '../../src/defineProject.ts'

import {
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
} from './runtimeFixtures.ts'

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

const JEST_EXTENDED = 'jest-extended'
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
      'libraries/example.ts': {
        '@darraghor/nestjs-typed/injectable-should-be-provided': 'on',
        '@typescript-eslint/no-magic-numbers': 'off',
        'zod/consistent-import': 'on',
      },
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
        library: ['aws', 'drizzle', 'eslint-plugin', 'i18next', 'jest', 'jest-dom', JEST_EXTENDED, 'nestjs', 'nestjs-swagger', 'postgresql', 'react', 'react-compiler', 'tanstack-query', 'zod'],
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
  // ESLint rejects the options a project setting writes when they don't match the rule's schema
  'package-json': {
    expectedRules: { 'package-json/package.json': { 'package-json/no-nonportable-scripts': 'on' } },
    files: { 'package-json/package.json': PACKAGE_JSON },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({
        files: ['**/package.json'],
        fileType: 'package-json',
        language: 'json',
        layout: true,
        project: { targets: { platforms: ['darwin', 'linux'] } },
      })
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
  'storybook': {
    expectedRules: {
      'storybook/Counter.stories.tsx': { 'no-restricted-exports': 'on', 'storybook/meta-satisfies-type': 'on', 'storybook/story-exports': 'on' },
      'storybook/main.ts': { 'storybook/no-uninstalled-addons': 'on', 'storybook/story-exports': 'off' },
    },
    files: {
      'storybook/Counter.stories.tsx': STORY,
      'storybook/Counter.tsx': TSX,
      // Stands for `.storybook/main.ts`, which the default `include` of the TypeScript configuration leaves out
      'storybook/main.ts': STORYBOOK_CONFIGURATION,
    },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({
        environment: ['browser'],
        files: ['**/*.ts', '**/*.tsx'],
        library: ['react', 'storybook'],
        overrides: [
          { files: ['**/*.stories.tsx'], fileType: 'story' },
          { environment: ['node'], files: ['**/main.ts'], fileType: 'tooling' },
        ],
        syntax: ['typescript', 'jsx'],
      })
    },
  },
  'tool-files': {
    expectedRules: {
      'tool-files/globals.d.ts': {
        'import-x/unambiguous': 'off',
        'no-restricted-exports': 'off',
        'sonarjs/file-name-differ-from-class': 'off',
      },
      'tool-files/vitest.config.ts': { 'import-x/no-anonymous-default-export': 'on', 'no-restricted-exports': 'on' },
    },
    files: {
      'tool-files/globals.d.ts': DECLARATION,
      'tool-files/vitest.config.ts': TOOL_CONFIGURATION,
    },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({
        environment: ['node'],
        files: ['**/*.ts'],
        overrides: [
          { files: ['**/*.config.ts'], fileType: 'tooling' },
          { files: ['**/*.d.ts'], fileType: 'declaration' },
        ],
        syntax: ['typescript'],
      })
    },
  },
  'vitest': {
    // jest-extended loses the rule Vitest supersedes
    expectedRules: {
      'vitest/example.test.ts': {
        '@typescript-eslint/unbound-method': 'off',
        'jest-dom/prefer-in-document': 'on',
        'jest-extended/prefer-to-have-been-called-once': 'off',
        'vitest/expect-expect': 'on',
        'vitest/padding-around-all': 'on',
        'vitest/unbound-method': 'on',
      },
      'vitest/test-setup.ts': {
        'no-unsanitized/method': 'off',
        'sonarjs/no-empty-test-file': 'off',
        'vitest/prefer-import-in-mock': 'on',
        'vitest/require-hook': 'off',
      },
    },
    files: {
      'vitest/example.test.ts': VITEST,
      'vitest/example.ts': TYPESCRIPT,
      'vitest/test-setup.ts': TYPESCRIPT,
    },
    getConfig: (pluginExports) => {
      return pluginExports.defineProject({
        environment: ['node'],
        files: ['**/*.ts'],
        layout: true,
        library: ['jest-dom', JEST_EXTENDED, 'vitest'],
        overrides: [
          { files: [TEST_FILES], fileType: 'test' },
          { files: ['**/test-setup.ts'], fileType: 'test-support' },
        ],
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
