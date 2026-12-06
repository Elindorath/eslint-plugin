# Introduction

This plugin is built around the power of exhaustiveness. It aggregate a lots of other plugins carefully selected and define a configuration for every rules available.

## Organization

We define 6 axes of rules:

- Language: css, javascript, json, json5, jsonc, markdown. Those are rules that only apply to code written in a given language. File names containing those rules are formatted as `language-${languageIdentifier}`.
- Source type: commonjs, module. Those are rules that only apply to code written for a given module system. File names containing those rules are formatted as `source-type-${sourceTypeIdentifier}`.
- Syntax: jsx, typescript. Those are rules that only apply for code written in a specific syntax. File names containing those rules are formatted as `syntax-${syntaxIdentifier}`.
- Environment: browser, native, node. Those are rules that only apply for code executed in specific environment. File names containing those rules are formatted as `environment-${environmentIdentifier}`.
- File type: source, test. Those are rules that only apply to test files, files being source files by default. File names containing those rules are formatted as `file-type-${fileTypeIdentifier}`.
- Library: aws, eslint-plugin, i18next, jest, react, react-native, tanstack-query. Those are rules that only apply for code using specific library. File names containing those rules are formatted as `library-${libraryIdentifier}`.

Additionally, as [Eslint deprecated rules for layout issues](https://eslint.org/blog/2023/10/deprecating-formatting-rules/), we isolate those rules in their own file by adding the suffix `-layout`. We may use a formatter like [Prettier](https://prettier.io/) or [dprint](https://dprint.dev/) in the future and doing so should help the transition.

Each plugin used is configured in its own directory under `configs/plugins/${pluginName}`. Its rules are segregated following the 6 axes.

To remain modular and adaptable to any project, none of the typed configuration exposed by this plugin constrains the linted files. It is the responsibility of the developer who consumed the configurations to do so. Since eslint configuration are just simple object, it is fairly easy to do it like this:

```javascript title="eslint.config.js"
const elindorath = require('@elindorath/eslint-plugin');

module.exports = [
  {
    files: ['**/*.ts'],
    ...elindorath.configs['syntax-typescript'],
  },
];
```

## Naming what the rules cannot guess

Some rules only report on abstractions they have been told about: a rule that doesn't know your components checks nothing on them, and looks configured while covering nothing. `defineProject` takes those names under `project.names`:

```javascript title="eslint.config.js"
elindorath.defineProject({
  library: ['react'],
  syntax: ['jsx', 'typescript'],

  project: {
    names: {
      componentElements: { MyButton: 'button' },
      effectHooks: ['useDeepEffect'],
      imageComponents: ['Img'],
    },
  },
})
```

Each entry is written into every rule option and plugin setting that reads it, replacing the value rather than extending it: the defaults shipped here are guesses at common naming, and a codebase that names its own is authoritative. The `test-codebase` check fails if a name has nowhere left to go, or if a configuration marks an option as belonging to the project without exposing it.

For ease of use, this plugin also exposes special configurations that aggregate multiple typed configurations tailored to commonly used file organizations in projects. Those configurations are array of typed configurations with a file constraint:

- The `eslint.config.js` is treated as an eslint config file.
- All files in the root `scripts` directory are treated as Node.js scripts that are used only in development environment.
- All files with the suffix `.test.${extension}` are treated as jest test files.

## Past and future

ESLint APIs are evolving quickly recently, thus sets a bit more constraints on plugins. This helps to clarify their contracts for the users but not all of them are (yet) following the new format. We maintain the `Plugin.md` file to keep track of what plugins are currently configured, what plugins are currently considered but not yet configured, and what plugins were considered but rejected, or once configured but removed.

## Maintenance (to be implemented)

The Eslint ecosystem is evolving rapidly. To profit from the last improvements as soon as possible and to ease the maintenance burden, we rely on the renovate bot for managing the eslint plugins we use, with the auto merging option activated for minor and patch changes (not major as this would potentially introduce breaking changes). But doing so blindly would break the exhaustiveness principle on which this plugin is based on. We add a bit of intelligence like so:

- We extract and store the meta object of each rule we use (with the script `scripts/extract-meta.js`)
- On each PR created, we compare the stored meta objects with the one of the currently installed rules (`scripts/compare-meta.js`)
- We block the auto-merging feature if two corresponding meta doesn't match and tag the PR with `Need config update`
