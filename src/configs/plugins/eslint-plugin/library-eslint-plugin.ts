import process from 'node:process'

import eslintPluginPlugin from 'eslint-plugin-eslint-plugin'
import { readPackageUpSync } from 'read-package-up'

import { ERROR } from '../../../constants.ts'
import type { FixedLinterConfig, RuleSeverityAndOptions } from '../../../types.ts'

import type { Linter } from 'eslint'


const eslintPluginConfig: FixedLinterConfig = {
  plugins: {
    'eslint-plugin': eslintPluginPlugin,
  },

  rules: {
    'eslint-plugin/consistent-output': [ERROR, 'always'],
    'eslint-plugin/fixer-return': [ERROR],
    'eslint-plugin/meta-property-ordering': [ERROR, [
      'type',
      'docs',
      'fixable',
      'hasSuggestions',
      'schema',
      'messages',
      'deprecated',
      'replacedBy',
    ]],
    'eslint-plugin/no-deprecated-context-methods': [ERROR],
    'eslint-plugin/no-deprecated-report-api': [ERROR],
    'eslint-plugin/no-identical-tests': [ERROR],
    'eslint-plugin/no-incomplete-meta-schema': [ERROR, {
      checks: {
        boundedTuples: true,
        explicitAdditionalProperties: true,
        explicitItems: true,
        typedItems: true,
      },
    }],
    'eslint-plugin/no-incorrect-meta-schema': [ERROR, {
      checks: {
        bareArrayRoot: true,
        emptyRoot: true,
        ignoredAdditionalItems: true,
        ignoredKeywords: true,
        ignoredRefSiblings: true,
        impossibleBounds: true,
        incompatibleTypeKeywords: true,
        nonArrayRootType: true,
        nonConstrainingRoot: true,
        unresolvedRefs: true,
      },
    }],
    'eslint-plugin/no-matching-violation-suggest-message-ids': [ERROR],
    'eslint-plugin/no-meta-replaced-by': [ERROR],
    'eslint-plugin/no-meta-schema-default': [ERROR],
    'eslint-plugin/no-missing-message-ids': [ERROR],
    'eslint-plugin/no-missing-placeholders': [ERROR],
    'eslint-plugin/no-only-tests': [ERROR],
    'eslint-plugin/no-unused-message-ids': [ERROR],
    'eslint-plugin/no-unused-placeholders': [ERROR],
    'eslint-plugin/no-useless-token-range': [ERROR],
    'eslint-plugin/prefer-message-ids': [ERROR],
    'eslint-plugin/prefer-object-rule': [ERROR],
    'eslint-plugin/prefer-output-null': [ERROR],
    'eslint-plugin/prefer-placeholders': [ERROR],
    'eslint-plugin/prefer-replace-text': [ERROR],
    'eslint-plugin/report-message-format': [ERROR, String.raw`[A-Z].*\.$`],
    'eslint-plugin/require-meta-default-options': [ERROR],
    'eslint-plugin/require-meta-docs-description': [ERROR, {
      pattern: '^(enforce|require|disallow)',
    }],
    'eslint-plugin/require-meta-docs-recommended': [ERROR, {
      allowNonBoolean: false,
    }],
    'eslint-plugin/require-meta-docs-url': getDocumentationUrlRuleEntry(ERROR),
    'eslint-plugin/require-meta-fixable': [ERROR, {
      // Configured value
      catchNoFixerButFixableProperty: true,
    }],
    'eslint-plugin/require-meta-has-suggestions': [ERROR],
    'eslint-plugin/require-meta-languages': [ERROR],
    'eslint-plugin/require-meta-schema': [ERROR, {
      // Configured value
      requireSchemaPropertyWhenOptionless: true,
    }],
    'eslint-plugin/require-meta-schema-description': [ERROR],
    'eslint-plugin/require-meta-type': [ERROR],
    'eslint-plugin/require-test-case-name': [ERROR, {
      // Configured value
      require: 'always',
    }],
    'eslint-plugin/require-test-error-positions': [ERROR],
    'eslint-plugin/test-case-property-ordering': [ERROR, [
      'code',
      'output',
      'options',
      'parserOptions',
      'errors',
    ]],
    'eslint-plugin/test-case-shorthand-strings': [ERROR, 'as-needed'],
    'eslint-plugin/unique-test-case-names': [ERROR],
  },
}

export {
  eslintPluginConfig,
  getDocumentationUrlRuleEntry,
}

function buildDocumentationUrlPattern(root: string) {
  // eslint-disable-next-line n/no-sync -- TODO: Find a better way to handle this
  const normalizedResult = readPackageUpSync({ cwd: root, normalize: true })

  if (!normalizedResult) {
    throw new Error('package.json not found')
  }

  const { private: isPrivate, repository, version } = normalizedResult.packageJson
  const repositoryUrl = typeof repository === 'string' ? repository : repository?.url

  if (repositoryUrl === undefined || !repositoryUrl) {
    throw new Error('missing repository in package.json')
  }

  // `repository.url` is stored in the canonical npm form, documentation urls need the plain repository URL
  const normalizedRepositoryUrl = repositoryUrl.replace(/^git\+/u, '').replace(/\.git$/u, '')
  // A package of a monorepo keeps its documentation in its own directory
  const directory = typeof repository === 'object' ? repository.directory : undefined

  return [normalizedRepositoryUrl, 'blob', getDocumentationRevision(version, isPrivate), directory, 'docs/rules/{{name}}.md']
    .filter(Boolean)
    .join('/')
}

// A private package has no published version to pin its documentation to
function getDocumentationRevision(version: string, isPrivate = false) {
  return isPrivate ? 'HEAD' : `v${version}`
}

// The package is looked up from `root`, the working directory when none is given
function getDocumentationUrlRuleEntry(severity: Linter.RuleSeverity, root?: string): RuleSeverityAndOptions {
  return [severity, {
    /*
     * Read when ESLint resolves this configuration, so that importing the plugin doesn't require
     * the consuming project to declare a repository
     */
    // Configured value
    get pattern() {
      return buildDocumentationUrlPattern(root ?? process.cwd())
    },
  }]
}
