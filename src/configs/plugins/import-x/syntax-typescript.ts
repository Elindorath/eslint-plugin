import path from 'node:path'
import process from 'node:process'

import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import importPlugin from 'eslint-plugin-import-x'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


const { createNodeResolver } = importPlugin
const resolversByTsconfigPath = new Map<string, unknown[]>()

const importTypescriptConfig: FixedLinterConfig = {
  plugins: {
    'import-x': importPlugin,
  },

  settings: {
    'import-x/extensions': [
      '.ts',
      '.tsx',
      '.json',
      '.json5',
    ],
    'import-x/parsers': {
      '@typescript-eslint/parser': ['.ts', '.tsx'],
    },
    'import-x/resolver-next': getTypescriptResolvers(path.resolve(process.cwd(), 'tsconfig.json')),
  },

  /* ----- Rules ----- */
  rules: {
    /* ----- Helpful warnings ----- */
    // OFF as it reports the exports of entry points and configuration files, which only the project knows. `knip` finds unused exports project-wide
    'import-x/no-unused-modules': [OFF, {
      ignoreExports: [],
      // Configured value
      ignoreUnusedTypeExports: true,
      // Configured value
      missingExports: true,
      src: [process.cwd()],
      // Deprecated
      suppressMissingFileEnumeratorAPIWarning: false,
      // Configured value
      unusedExports: true,
    }],

    /* ----- Module systems ----- */
    // OFF as we use commonjs in node context
    'import-x/no-commonjs': [OFF, {
      allowConditionalRequire: true,
      allowPrimitiveModules: false,
      allowRequire: false,
    }],
    // OFF as we use node module in node context
    'import-x/no-nodejs-modules': [OFF, {
      allow: [],
    }],

    /* ----- Style guide ----- */
    /**
     * Might duplicate warning from the '@typescript-eslint/consistent-type-imports' rule
     */
    // Configured value
    'import-x/consistent-type-specifier-style': [ERROR, 'prefer-top-level'],
    // Configured value
    'import-x/extensions': [ERROR, 'always', {
      checkSelfReference: false,
      // Configured value
      checkTypeImports: true,
      // Configured value
      ignorePackages: true,
      // Configured value
      pattern: {
        ts: 'ignorePackages',
        tsx: 'ignorePackages',
      },
    }],
  },
}

export {
  getTypescriptResolvers,
  importTypescriptConfig,
}

/**
 * The TypeScript configuration a resolver follows is fixed when it is created. Resolvers are shared
 * per configuration, as each keeps its own resolution cache.
 */
function getTypescriptResolvers(tsconfigPath: string) {
  const resolvers = resolversByTsconfigPath.get(tsconfigPath) ?? [
    createTypeScriptImportResolver({
      project: tsconfigPath,
    }),
    createNodeResolver(),
  ]

  resolversByTsconfigPath.set(tsconfigPath, resolvers)

  return resolvers
}
