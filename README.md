# Introduction

This plugin is built around the power of exhaustiveness. It aggregate a lots of other plugins carefully selected and define a configuration for every rules available.

## Organization

We define 6 axes of rules:

- Language: css, javascript, json, json5, jsonc, markdown. Those are rules that only apply to code written in a given language. File names containing those rules are formatted as `language-${languageIdentifier}`.
- Source type: commonjs, module. Those are rules that only apply to code written for a given module system. File names containing those rules are formatted as `source-type-${sourceTypeIdentifier}`.
- Syntax: jsx, typescript. Those are rules that only apply for code written in a specific syntax. File names containing those rules are formatted as `syntax-${syntaxIdentifier}`.
- Environment: browser, native, node. Those are rules that only apply for code executed in specific environment. File names containing those rules are formatted as `environment-${environmentIdentifier}`.
- File type: declaration, entrypoint, executable, package-json, source, story, test, test-support, tooling. Those are rules that only apply to TypeScript declaration files, to the entrypoint of a package, the `index` file that gathers what it exposes, to executables, the only files allowed to use top-level await, to `package.json` files, to story files written in Component Story Format, to test files, to the files that support the tests without declaring any, such as setup files and test helpers, or to tool configuration files such as `vitest.config.ts`, files being source files by default. A project declares them on the files they apply to, as in `overrides: [{ files: ['**/*.d.ts'], fileType: 'declaration' }]`. The package-json rules also need the json language. File names containing those rules are formatted as `file-type-${fileTypeIdentifier}`.
- Library: aws, drizzle, eslint-plugin, i18next, jest, jest-dom, jest-extended, nestjs, nestjs-swagger, postgresql, react, react-compiler, react-native, storybook, tanstack-query, vitest, zod. Those are rules that only apply for code using specific library. File names containing those rules are formatted as `library-${libraryIdentifier}`. Declaring both jest and vitest on the same files isn't supported. jest-dom and jest-extended add the rules of their matchers to either test runner. The zod rules expect Zod 4.6 or later. postgresql teaches cspell the names of PostgreSQL functions, types and extensions, and stacks with drizzle on a PostgreSQL database. react-compiler declares that the React Compiler builds the code, so the rules about values recreated at each render are off. storybook checks story files and the `.storybook/main` tool configuration.

Additionally, as [Eslint deprecated rules for layout issues](https://eslint.org/blog/2023/10/deprecating-formatting-rules/), we isolate those rules in their own file by adding the suffix `-layout`. We may use a formatter like [Prettier](https://prettier.io/) or [dprint](https://dprint.dev/) in the future and doing so should help the transition.

Each plugin used is configured in its own directory under `configs/plugins/${pluginName}`. Its rules are segregated following the 6 axes.

To remain modular and adaptable to any project, none of the typed configuration exposed by this plugin constrains the linted files. It is the responsibility of the developer who consumed the configurations to do so. Since eslint configuration are just simple object, it is fairly easy to do it like this:

```javascript title="eslint.config.js"
const elindorathPlugin = require('@elindorath/eslint-plugin');

module.exports = [
  {
    files: ['**/*.ts'],
    ...elindorathPlugin.configs['syntax-typescript'],
  },
];
```

## Describing the project

Some rules depend on the project they lint: where its `package.json` and TypeScript configuration live, what it calls its own components, which environments it supports. `defineProject` reads what it can from the project, and takes the rest under `project`:

```javascript title="eslint.config.js"
elindorathPlugin.defineProject({
  files: ['**/*.ts', '**/*.tsx'],
  library: ['react'],
  syntax: ['jsx', 'typescript'],

  project: {
    root: import.meta.dirname,
    names: {
      componentElements: { MyButton: 'button' },
      effectHooks: ['useDeepEffect'],
      imageComponents: ['Img'],
    },
    targets: { browsers: 'defaults', node: '22' },
  },
})
```

### Where the project is read from

`root` is the directory holding the project's `package.json`, relative to the working directory, which it defaults to. `tsconfig` is its TypeScript configuration, relative to `root`, `tsconfig.json` by default. Both apply to every group of the declaration.

ESLint reads the configuration file closest to each linted file, but the working directory stays wherever the command runs: an editor, a hook at the root of a monorepo, or `eslint packages/app` from there. `root: import.meta.dirname` reads the project from the directory of the configuration file whatever the working directory. In a monorepo, each package gets its own configuration file and its own declaration.

They point the TypeScript parser and import resolver, the `package.json` that `import-x/no-extraneous-dependencies` and `eslint-plugin/require-meta-docs-url` read, the directory `@darraghor/nestjs-typed/injectable-should-be-provided` searches for NestJS modules, and the TypeScript configuration `no-unreachable` depends on: the compiler already fails on unreachable code when `allowUnreachableCode` is `false`, so the rule is turned off there.

### Naming what the rules cannot guess

A rule that only reports on abstractions it has been told about checks nothing on yours until it knows them, and looks configured while covering nothing. Each entry of `names` is written into every rule option and plugin setting that reads it, replacing the value rather than extending it: the defaults shipped here are guesses at common naming, and a codebase that names its own is authoritative.

### Targets

`unicorn/no-unnecessary-polyfills` reads the environments the project supports from its Browserslist configuration or the `engines` of the closest `package.json`, and the `n` rules from `engines`. `targets` declares them instead: `browsers` takes Browserslist queries, `node` the oldest supported Node.js version.

`package-json/no-nonportable-scripts` checks the scripts of a `package.json` on every operating system, and the install scripts and `prepare` of a published package on the ones its `os` field allows. `platforms` declares the operating systems the project supports, among `darwin`, `linux` and `win32`. Every script is then checked on those only, the install scripts and `prepare` included, whatever `os` allows.

The rules a group declares itself keep the last word over what `project` writes. The `test-codebase` check fails if a project setting has nowhere left to go, or if a configuration marks an option as belonging to the project without exposing it.

For ease of use, this plugin also exposes special configurations that aggregate multiple typed configurations tailored to commonly used file organizations in projects. Those configurations are array of typed configurations with a file constraint:

- The `eslint.config.js` is treated as an eslint config file.
- All files in the root `scripts` directory are treated as Node.js scripts that are used only in development environment.
- All files with the suffix `.test.${extension}` are treated as jest test files.

## Unused code

`import-x/no-unused-modules` is off: it reports the exports of entry points and configuration files, which only the project knows. [knip](https://knip.dev) finds unused files, exports and dependencies across the whole project, reading its entry points from `package.json` and from the configuration of the tools it uses, ESLint included. This repository runs it with `yarn knip`.

## Past and future

ESLint APIs are evolving quickly recently, thus sets a bit more constraints on plugins. This helps to clarify their contracts for the users but not all of them are (yet) following the new format. We maintain the `Plugin.md` file to keep track of what plugins are currently configured, what plugins are currently considered but not yet configured, and what plugins were considered but rejected, or once configured but removed.

## Maintenance (to be implemented)

The Eslint ecosystem is evolving rapidly. To profit from the last improvements as soon as possible and to ease the maintenance burden, we rely on the renovate bot for managing the eslint plugins we use, with the auto merging option activated for minor and patch changes (not major as this would potentially introduce breaking changes). But doing so blindly would break the exhaustiveness principle on which this plugin is based on. We add a bit of intelligence like so:

- We extract and store the meta object of each rule we use (with the script `scripts/extract-meta.js`)
- On each PR created, we compare the stored meta objects with the one of the currently installed rules (`scripts/compare-meta.js`)
- We block the auto-merging feature if two corresponding meta doesn't match and tag the PR with `Need config update`
