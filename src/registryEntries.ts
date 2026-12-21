import { environmentBrowserConfig } from './configs/environment-browser.ts'
import { environmentNodeConfig } from './configs/environment-node.ts'
import { environmentNodeFileTypeTestConfig } from './configs/environment-node&file-type-test.ts'
import { environmentNodeSourceTypeCommonJsConfig } from './configs/environment-node-source-type-commonjs.ts'
import { fileTypeDeclarationConfig } from './configs/file-type-declaration.ts'
import { fileTypeEntrypointConfig } from './configs/file-type-entrypoint.ts'
import { fileTypeExecutableConfig } from './configs/file-type-executable.ts'
import { fileTypePackageJsonLanguageJsonConfig } from './configs/file-type-package-json&language-json.ts'
import { fileTypeStoryConfig } from './configs/file-type-story.ts'
import { fileTypeTestConfig } from './configs/file-type-test.ts'
import { fileTypeTestSupportConfig } from './configs/file-type-test-support.ts'
import { fileTypeToolingConfig } from './configs/file-type-tooling.ts'
import { languageCssConfig } from './configs/language-css.ts'
import { languageCssLayoutConfig } from './configs/language-css-layout.ts'
import { languageJavascriptConfig } from './configs/language-javascript.ts'
import { languageJavascriptLayoutConfig } from './configs/language-javascript-layout.ts'
import { languageJson5Config } from './configs/language-json5.ts'
import { languageJson5LayoutConfig } from './configs/language-json5-layout.ts'
import { languageJsonConfig } from './configs/language-json.ts'
import { languageJsoncConfig } from './configs/language-jsonc.ts'
import { languageJsoncLayoutConfig } from './configs/language-jsonc-layout.ts'
import { languageJsonLayoutConfig } from './configs/language-json-layout.ts'
import { languageMarkdownConfig } from './configs/language-markdown.ts'
import { libraryAwsConfig } from './configs/library-aws.ts'
import { libraryDrizzleConfig } from './configs/library-drizzle.ts'
import { libraryDrizzleLibraryEslintPluginConfig } from './configs/library-drizzle&library-eslint-plugin.ts'
import { libraryDrizzleLibraryNestjsConfig } from './configs/library-drizzle&library-nestjs.ts'
import { libraryEslintPluginConfig } from './configs/library-eslint-plugin.ts'
import { libraryEslintPluginFileTypeEntrypointConfig } from './configs/library-eslint-plugin&file-type-entrypoint.ts'
import { libraryEslintPluginFileTypeTestConfig } from './configs/library-eslint-plugin&file-type-test.ts'
import { libraryEslintPluginSyntaxTypescriptConfig } from './configs/library-eslint-plugin&syntax-typescript.ts'
import { libraryI18nextConfig } from './configs/library-i18next.ts'
import { libraryJestConfig } from './configs/library-jest.ts'
import { libraryJestSyntaxTypescriptConfig } from './configs/library-jest&syntax-typescript.ts'
import { libraryJestDomConfig } from './configs/library-jest-dom.ts'
import { libraryJestExtendedConfig } from './configs/library-jest-extended.ts'
import { libraryJestExtendedLibraryVitestConfig } from './configs/library-jest-extended&library-vitest.ts'
import { libraryJestLayoutConfig } from './configs/library-jest-layout.ts'
import { libraryNestjsConfig } from './configs/library-nestjs.ts'
import { libraryNestjsFileTypeTestConfig } from './configs/library-nestjs&file-type-test.ts'
import { libraryNestjsLibraryVitestConfig } from './configs/library-nestjs&library-vitest.ts'
import { libraryNestjsSyntaxTypescriptConfig } from './configs/library-nestjs&syntax-typescript.ts'
import { libraryNestjsSwaggerConfig } from './configs/library-nestjs-swagger.ts'
import { libraryNestjsSwaggerFileTypeTestConfig } from './configs/library-nestjs-swagger&file-type-test.ts'
import { libraryNestjsSwaggerSyntaxTypescriptConfig } from './configs/library-nestjs-swagger&syntax-typescript.ts'
import { libraryPostgresqlConfig } from './configs/library-postgresql.ts'
import { libraryReactConfig } from './configs/library-react.ts'
import { libraryReactEnvironmentBrowserConfig } from './configs/library-react&environment-browser.ts'
import { libraryReactLibraryTanstackQueryConfig } from './configs/library-react&library-tanstack-query.ts'
import { libraryReactCompilerConfig } from './configs/library-react-compiler.ts'
import { libraryReactCompilerSyntaxJsxConfig } from './configs/library-react-compiler&syntax-jsx.ts'
import { libraryReactNativeConfig } from './configs/library-react-native.ts'
import { libraryReactNativeEnvironmentNativeConfig } from './configs/library-react-native&environment-native.ts'
import { libraryReactNativeLibraryTanstackQueryConfig } from './configs/library-react-native&library-tanstack-query.ts'
import { libraryReactNativeSyntaxJsxConfig } from './configs/library-react-native&syntax-jsx.ts'
import { libraryReactNativeSyntaxTypescriptConfig } from './configs/library-react-native&syntax-typescript.ts'
import { libraryStorybookFileTypeStoryConfig } from './configs/library-storybook&file-type-story.ts'
import { libraryStorybookFileTypeStorySyntaxTypescriptConfig } from './configs/library-storybook&file-type-story&syntax-typescript.ts'
import { libraryStorybookFileTypeToolingConfig } from './configs/library-storybook&file-type-tooling.ts'
import { libraryTanstackQueryConfig } from './configs/library-tanstack-query.ts'
import { libraryTanstackQuerySyntaxTypescriptConfig } from './configs/library-tanstack-query&syntax-typescript.ts'
import { libraryVitestConfig } from './configs/library-vitest.ts'
import { libraryVitestFileTypeTestSupportConfig } from './configs/library-vitest&file-type-test-support.ts'
import { libraryVitestSyntaxTypescriptConfig } from './configs/library-vitest&syntax-typescript.ts'
import { libraryVitestLayoutConfig } from './configs/library-vitest-layout.ts'
import { libraryZodConfig } from './configs/library-zod.ts'
import { libraryZodSyntaxTypescriptConfig } from './configs/library-zod&syntax-typescript.ts'
import { sourceTypeCommonJsConfig } from './configs/source-type-commonjs.ts'
import { syntaxJsxConfig } from './configs/syntax-jsx.ts'
import { syntaxJsxLayoutConfig } from './configs/syntax-jsx-layout.ts'
import { syntaxTypescriptConfig } from './configs/syntax-typescript.ts'
import { syntaxTypescriptEnvironmentBrowserConfig } from './configs/syntax-typescript&environment-browser.ts'
import { syntaxTypescriptEnvironmentNodeConfig } from './configs/syntax-typescript&environment-node.ts'
import { syntaxTypescriptFileTypeDeclarationConfig } from './configs/syntax-typescript&file-type-declaration.ts'
import { syntaxTypescriptFileTypeStoryConfig } from './configs/syntax-typescript&file-type-story.ts'
import { syntaxTypescriptFileTypeTestConfig } from './configs/syntax-typescript&file-type-test.ts'
import { syntaxTypescriptLibraryReactConfig } from './configs/syntax-typescript&library-react.ts'
import { syntaxTypescriptLayoutConfig } from './configs/syntax-typescript-layout.ts'

import type { RegistryEntry } from './registry.ts'


const ESLINT_PLUGIN = 'eslint-plugin'
const JEST_EXTENDED = 'jest-extended'
const NESTJS_SWAGGER = 'nestjs-swagger'
const REACT_COMPILER = 'react-compiler'
const REACT_NATIVE = 'react-native'
const TANSTACK_QUERY = 'tanstack-query'
const TEST_SUPPORT = 'test-support'

/*
 * Ordered from the least to the most specific, so that a configuration written for several axes
 * has the last word over the ones written for each of them
 */
const REGISTRY: RegistryEntry[] = [
  { config: languageJavascriptConfig, layout: false, terms: { language: ['javascript'] } },
  { config: languageJavascriptLayoutConfig, layout: true, terms: { language: ['javascript'] } },
  { config: languageCssConfig, layout: false, terms: { language: ['css'] } },
  { config: languageCssLayoutConfig, layout: true, terms: { language: ['css'] } },
  { config: languageJsonConfig, layout: false, terms: { language: ['json'] } },
  { config: languageJsonLayoutConfig, layout: true, terms: { language: ['json'] } },
  { config: languageJsoncConfig, layout: false, terms: { language: ['jsonc'] } },
  { config: languageJsoncLayoutConfig, layout: true, terms: { language: ['jsonc'] } },
  { config: languageJson5Config, layout: false, terms: { language: ['json5'] } },
  { config: languageJson5LayoutConfig, layout: true, terms: { language: ['json5'] } },
  { config: languageMarkdownConfig, layout: false, terms: { language: ['markdown'] } },
  { config: sourceTypeCommonJsConfig, layout: false, terms: { sourceType: ['commonjs'] } },
  { config: syntaxTypescriptConfig, layout: false, terms: { syntax: ['typescript'] } },
  { config: syntaxTypescriptLayoutConfig, layout: true, terms: { syntax: ['typescript'] } },
  { config: syntaxJsxConfig, layout: false, terms: { syntax: ['jsx'] } },
  { config: syntaxJsxLayoutConfig, layout: true, terms: { syntax: ['jsx'] } },
  { config: environmentBrowserConfig, layout: false, terms: { environment: ['browser'] } },
  { config: environmentNodeConfig, layout: false, terms: { environment: ['node'] } },
  { config: libraryAwsConfig, layout: false, terms: { library: ['aws'] } },
  { config: libraryDrizzleConfig, layout: false, terms: { library: ['drizzle'] } },
  { config: libraryEslintPluginConfig, layout: false, terms: { library: [ESLINT_PLUGIN] } },
  { config: libraryI18nextConfig, layout: false, terms: { library: ['i18next'] } },
  { config: libraryJestConfig, layout: false, terms: { library: ['jest'] } },
  { config: libraryJestLayoutConfig, layout: true, terms: { library: ['jest'] } },
  { config: libraryJestDomConfig, layout: false, terms: { library: ['jest-dom'] } },
  { config: libraryJestExtendedConfig, layout: false, terms: { library: [JEST_EXTENDED] } },
  { config: libraryNestjsConfig, layout: false, terms: { library: ['nestjs'] } },
  { config: libraryNestjsSwaggerConfig, layout: false, terms: { library: [NESTJS_SWAGGER] } },
  { config: libraryPostgresqlConfig, layout: false, terms: { library: ['postgresql'] } },
  { config: libraryReactConfig, layout: false, terms: { library: ['react'] } },
  { config: libraryReactCompilerConfig, layout: false, terms: { library: [REACT_COMPILER] } },
  { config: libraryReactNativeConfig, layout: false, terms: { library: [REACT_NATIVE] } },
  { config: libraryTanstackQueryConfig, layout: false, terms: { library: [TANSTACK_QUERY] } },
  { config: libraryVitestConfig, layout: false, terms: { library: ['vitest'] } },
  { config: libraryVitestLayoutConfig, layout: true, terms: { library: ['vitest'] } },
  { config: libraryZodConfig, layout: false, terms: { library: ['zod'] } },
  { config: fileTypeToolingConfig, layout: false, terms: { fileType: ['tooling'] } },
  { config: fileTypeDeclarationConfig, layout: false, terms: { fileType: ['declaration'] } },
  { config: fileTypeEntrypointConfig, layout: false, terms: { fileType: ['entrypoint'] } },
  { config: fileTypeExecutableConfig, layout: false, terms: { fileType: ['executable'] } },
  { config: fileTypeTestConfig, layout: false, terms: { fileType: ['test'] } },
  { config: fileTypeTestSupportConfig, layout: false, terms: { fileType: [TEST_SUPPORT] } },
  { config: fileTypeStoryConfig, layout: false, terms: { fileType: ['story'] } },
  {
    config: environmentNodeSourceTypeCommonJsConfig,
    layout: false,
    terms: { environment: ['node'], sourceType: ['commonjs'] },
  },
  {
    config: syntaxTypescriptEnvironmentNodeConfig,
    layout: false,
    terms: { environment: ['node'], syntax: ['typescript'] },
  },
  {
    config: syntaxTypescriptEnvironmentBrowserConfig,
    layout: false,
    terms: { environment: ['browser'], syntax: ['typescript'] },
  },
  {
    config: syntaxTypescriptFileTypeDeclarationConfig,
    layout: false,
    terms: { fileType: ['declaration'], syntax: ['typescript'] },
  },
  {
    config: syntaxTypescriptFileTypeTestConfig,
    layout: false,
    terms: { fileType: ['test'], syntax: ['typescript'] },
  },
  {
    config: syntaxTypescriptFileTypeStoryConfig,
    layout: false,
    terms: { fileType: ['story'], syntax: ['typescript'] },
  },
  {
    config: environmentNodeFileTypeTestConfig,
    layout: false,
    terms: { environment: ['node'], fileType: ['test'] },
  },
  { config: fileTypePackageJsonLanguageJsonConfig, layout: false, terms: { fileType: ['package-json'], language: ['json'] } },
  { config: libraryEslintPluginFileTypeEntrypointConfig, layout: false, terms: { fileType: ['entrypoint'], library: [ESLINT_PLUGIN] } },
  { config: libraryEslintPluginFileTypeTestConfig, layout: false, terms: { fileType: ['test'], library: [ESLINT_PLUGIN] } },
  { config: libraryStorybookFileTypeStoryConfig, layout: false, terms: { fileType: ['story'], library: ['storybook'] } },
  { config: libraryStorybookFileTypeToolingConfig, layout: false, terms: { fileType: ['tooling'], library: ['storybook'] } },
  { config: libraryVitestFileTypeTestSupportConfig, layout: false, terms: { fileType: [TEST_SUPPORT], library: ['vitest'] } },
  { config: libraryEslintPluginSyntaxTypescriptConfig, layout: false, terms: { library: [ESLINT_PLUGIN], syntax: ['typescript'] } },
  {
    config: libraryJestSyntaxTypescriptConfig,
    layout: false,
    terms: { library: ['jest'], syntax: ['typescript'] },
  },
  {
    config: libraryNestjsSyntaxTypescriptConfig,
    layout: false,
    terms: { library: ['nestjs'], syntax: ['typescript'] },
  },
  {
    config: libraryNestjsSwaggerSyntaxTypescriptConfig,
    layout: false,
    terms: { library: [NESTJS_SWAGGER], syntax: ['typescript'] },
  },
  { config: libraryNestjsFileTypeTestConfig, layout: false, terms: { fileType: ['test'], library: ['nestjs'] } },
  { config: libraryNestjsSwaggerFileTypeTestConfig, layout: false, terms: { fileType: ['test'], library: [NESTJS_SWAGGER] } },
  {
    config: libraryReactEnvironmentBrowserConfig,
    layout: false,
    terms: { environment: ['browser'], library: ['react'] },
  },
  {
    config: syntaxTypescriptLibraryReactConfig,
    layout: false,
    terms: { library: ['react'], syntax: ['typescript'] },
  },
  { config: libraryReactNativeSyntaxJsxConfig, layout: false, terms: { library: [REACT_NATIVE], syntax: ['jsx'] } },
  { config: libraryReactNativeEnvironmentNativeConfig, layout: false, terms: { environment: ['native'], library: [REACT_NATIVE] } },
  { config: libraryReactNativeSyntaxTypescriptConfig, layout: false, terms: { library: [REACT_NATIVE], syntax: ['typescript'] } },
  { config: libraryReactCompilerSyntaxJsxConfig, layout: false, terms: { library: [REACT_COMPILER], syntax: ['jsx'] } },
  { config: libraryDrizzleLibraryEslintPluginConfig, layout: false, terms: { library: ['drizzle', ESLINT_PLUGIN] } },
  {
    config: libraryDrizzleLibraryNestjsConfig,
    layout: false,
    terms: { library: ['drizzle', 'nestjs'] },
  },
  {
    config: libraryJestExtendedLibraryVitestConfig,
    layout: false,
    terms: { library: [JEST_EXTENDED, 'vitest'] },
  },
  {
    config: libraryNestjsLibraryVitestConfig,
    layout: false,
    terms: { library: ['nestjs', 'vitest'] },
  },
  {
    config: libraryReactLibraryTanstackQueryConfig,
    layout: false,
    terms: { library: ['react', TANSTACK_QUERY] },
  },
  {
    config: libraryReactNativeLibraryTanstackQueryConfig,
    layout: false,
    terms: { library: [REACT_NATIVE, TANSTACK_QUERY] },
  },
  {
    config: libraryTanstackQuerySyntaxTypescriptConfig,
    layout: false,
    terms: { library: [TANSTACK_QUERY], syntax: ['typescript'] },
  },
  {
    config: libraryVitestSyntaxTypescriptConfig,
    layout: false,
    terms: { library: ['vitest'], syntax: ['typescript'] },
  },
  {
    config: libraryZodSyntaxTypescriptConfig,
    layout: false,
    terms: { library: ['zod'], syntax: ['typescript'] },
  },
  {
    config: libraryStorybookFileTypeStorySyntaxTypescriptConfig,
    layout: false,
    terms: { fileType: ['story'], library: ['storybook'], syntax: ['typescript'] },
  },
]

export { REGISTRY }
