import { ERROR, OFF } from '../../constants.ts'
import { defineProject } from '../../defineProject.ts'
import { getRuleConfig, getRuleConfigOverride } from '../../utilities.ts'

import { overrideEslintConfig } from '../overrides/eslint-config.ts'
import { overrideMarkdownCodeBlockConfig, overrideMarkdownConfig } from '../overrides/markdown.ts'
import { overrideScriptsConfig, overrideScriptsTypescriptConfig } from '../overrides/scripts.ts'
import { stylisticJavascriptLayoutConfig } from '../plugins/stylistic/language-javascript-layout.ts'
import { syntaxTypescriptConfig } from '../syntax-typescript.ts'


const typescriptNamingConventionRuleConfig = getRuleConfig('@typescript-eslint/naming-convention', syntaxTypescriptConfig)
const [severity, ...options] = typescriptNamingConventionRuleConfig

export const projectEslintPluginConfig = [
  ...defineProject({
    environment: ['node'],
    files: ['**/*.ts'],
    layout: true,
    library: ['eslint-plugin'],

    rules: {
      // Arrays are not checked as it prevents us to respect the rule configuration format convention
      '@stylistic/list-style': getRuleConfigOverride('@stylistic/list-style', stylisticJavascriptLayoutConfig, {
        overrides: {
          // eslint-disable-next-line @typescript-eslint/naming-convention -- AST Node
          'ArrayExpression': 'off',
          '{}': {
            singleLine: {
              spacing: 'always',
            },
          },
        },
      }),
      '@typescript-eslint/naming-convention': [severity,
        ...options,
        {
          selector: 'property',
          // eslint-disable-next-line unicorn/no-null -- Required by the rule schema
          format: null,
          modifiers: ['requiresQuotes'],
        },
      ],
      // OFF as this plugin exposes its configurations by gathering them in a single object
      'canonical/no-re-export': [OFF],
      // OFF as we rely on filenames to organize configurations
      'filenames-simple/named-export': [OFF],
      // OFF as we need to import all plugin configurations in final configuration files
      'import-x/max-dependencies': [OFF],
      // OFF as it is more convenient to centralize constants
      'import-x/no-relative-parent-imports': [OFF],
      'quote-props': [OFF, 'consistent-as-needed', {
        keywords: false,
        numbers: false,
        unnecessary: true,
      }],
      'unicorn/filename-case': [ERROR, {
        cases: {
          camelCase: true,
          kebabCase: true,
        },
      }],
      'unicorn/name-replacements': [ERROR, {
        // Default here: https://github.com/sindresorhus/eslint-plugin-unicorn/blob/28e7498ad06679bb92343db53bb40a7b5ba2990a/rules/shared/abbreviations.js#L230
        allowList: {},
        // Configured value
        checkDefaultAndNamespaceImports: true,
        checkFilenames: true,
        checkProperties: false,
        // Configured value
        checkShorthandImports: true,
        // Configured value
        checkShorthandProperties: true,
        checkVariables: true,
        extendDefaultAllowList: true,
        extendDefaultReplacements: true,
        ignore: [],
        // Default here: https://github.com/sindresorhus/eslint-plugin-unicorn/blob/28e7498ad06679bb92343db53bb40a7b5ba2990a/rules/shared/abbreviations.js#L3
        replacements: {},
      }],
      'unicorn/no-keyword-prefix': [ERROR, {
        // Configured value
        checkProperties: false,
        disallowedPrefixes: ['new', 'class'],
        onlyCamelCase: true,
      }],
    },
    syntax: ['typescript'],
  }),
  overrideEslintConfig,
  ...defineProject({ files: ['**/package.json'], fileType: 'package-json', language: 'json', layout: true }),
  overrideScriptsConfig,
  overrideScriptsTypescriptConfig,
  overrideMarkdownConfig,
  overrideMarkdownCodeBlockConfig,
  {
    files: ['**/eslint.config.ts'],
    rules: {
      // OFF as ESLint mandates this filename
      'canonical/filename-match-exported': [OFF],
      // OFF as ESLint mandates this filename
      'sonarjs/file-name-differ-from-class': [OFF],
    },
  },
  {
    rules: {
      // OFF as this repository hands whole module objects to ESLint, be it parsers or the utility namespace it exposes
      'sonarjs/no-wildcard-import': [OFF],
    },
  },
]
