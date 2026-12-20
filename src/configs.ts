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
import { projectEslintPluginConfig } from './configs/projects/eslint-plugin.ts'
import { projectReactConfig } from './configs/projects/react.ts'
import { projectReactNativeConfig } from './configs/projects/react-native.ts'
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

export const configs = {
  'environment-browser': environmentBrowserConfig,
  'environment-node': environmentNodeConfig,
  'environment-node&file-type-test': environmentNodeFileTypeTestConfig,
  'environment-node-source-type-commonjs': environmentNodeSourceTypeCommonJsConfig,
  'file-type-declaration': fileTypeDeclarationConfig,
  'file-type-entrypoint': fileTypeEntrypointConfig,
  'file-type-executable': fileTypeExecutableConfig,
  'file-type-package-json&language-json': fileTypePackageJsonLanguageJsonConfig,
  'file-type-story': fileTypeStoryConfig,
  'file-type-test': fileTypeTestConfig,
  'file-type-test-support': fileTypeTestSupportConfig,
  'file-type-tooling': fileTypeToolingConfig,
  'language-css': languageCssConfig,
  'language-css-layout': languageCssLayoutConfig,
  'language-javascript': languageJavascriptConfig,
  'language-javascript-layout': languageJavascriptLayoutConfig,
  'language-json': languageJsonConfig,
  'language-json5': languageJson5Config,
  'language-json5-layout': languageJson5LayoutConfig,
  'language-json-layout': languageJsonLayoutConfig,
  'language-jsonc': languageJsoncConfig,
  'language-jsonc-layout': languageJsoncLayoutConfig,
  'language-markdown': languageMarkdownConfig,
  'library-aws': libraryAwsConfig,
  'library-drizzle': libraryDrizzleConfig,
  'library-drizzle&library-eslint-plugin': libraryDrizzleLibraryEslintPluginConfig,
  'library-drizzle&library-nestjs': libraryDrizzleLibraryNestjsConfig,
  'library-eslint-plugin': libraryEslintPluginConfig,
  'library-eslint-plugin&file-type-entrypoint': libraryEslintPluginFileTypeEntrypointConfig,
  'library-eslint-plugin&file-type-test': libraryEslintPluginFileTypeTestConfig,
  'library-eslint-plugin&syntax-typescript': libraryEslintPluginSyntaxTypescriptConfig,
  'library-i18next': libraryI18nextConfig,
  'library-jest': libraryJestConfig,
  'library-jest&syntax-typescript': libraryJestSyntaxTypescriptConfig,
  'library-jest-dom': libraryJestDomConfig,
  'library-jest-extended': libraryJestExtendedConfig,
  'library-jest-extended&library-vitest': libraryJestExtendedLibraryVitestConfig,
  'library-jest-layout': libraryJestLayoutConfig,
  'library-nestjs': libraryNestjsConfig,
  'library-nestjs&file-type-test': libraryNestjsFileTypeTestConfig,
  'library-nestjs&library-vitest': libraryNestjsLibraryVitestConfig,
  'library-nestjs&syntax-typescript': libraryNestjsSyntaxTypescriptConfig,
  'library-nestjs-swagger': libraryNestjsSwaggerConfig,
  'library-nestjs-swagger&file-type-test': libraryNestjsSwaggerFileTypeTestConfig,
  'library-nestjs-swagger&syntax-typescript': libraryNestjsSwaggerSyntaxTypescriptConfig,
  'library-postgresql': libraryPostgresqlConfig,
  'library-react': libraryReactConfig,
  'library-react&environment-browser': libraryReactEnvironmentBrowserConfig,
  'library-react&library-tanstack-query': libraryReactLibraryTanstackQueryConfig,
  'library-react-compiler': libraryReactCompilerConfig,
  'library-react-compiler&syntax-jsx': libraryReactCompilerSyntaxJsxConfig,
  'library-react-native&syntax-jsx': libraryReactNativeSyntaxJsxConfig,
  'library-react-native&syntax-typescript': libraryReactNativeSyntaxTypescriptConfig,
  'library-storybook&file-type-story': libraryStorybookFileTypeStoryConfig,
  'library-storybook&file-type-story&syntax-typescript': libraryStorybookFileTypeStorySyntaxTypescriptConfig,
  'library-storybook&file-type-tooling': libraryStorybookFileTypeToolingConfig,
  'library-tanstack-query': libraryTanstackQueryConfig,
  'library-tanstack-query&syntax-typescript': libraryTanstackQuerySyntaxTypescriptConfig,
  'library-vitest': libraryVitestConfig,
  'library-vitest&file-type-test-support': libraryVitestFileTypeTestSupportConfig,
  'library-vitest&syntax-typescript': libraryVitestSyntaxTypescriptConfig,
  'library-vitest-layout': libraryVitestLayoutConfig,
  'library-zod': libraryZodConfig,
  'library-zod&syntax-typescript': libraryZodSyntaxTypescriptConfig,
  'project-eslint-plugin': projectEslintPluginConfig,
  'project-react': projectReactConfig,
  'project-react-native': projectReactNativeConfig,
  'source-type-commonjs': sourceTypeCommonJsConfig,
  'syntax-jsx': syntaxJsxConfig,
  'syntax-jsx-layout': syntaxJsxLayoutConfig,
  'syntax-typescript': syntaxTypescriptConfig,
  'syntax-typescript&environment-browser': syntaxTypescriptEnvironmentBrowserConfig,
  'syntax-typescript&environment-node': syntaxTypescriptEnvironmentNodeConfig,
  'syntax-typescript&file-type-declaration': syntaxTypescriptFileTypeDeclarationConfig,
  'syntax-typescript&file-type-story': syntaxTypescriptFileTypeStoryConfig,
  'syntax-typescript&file-type-test': syntaxTypescriptFileTypeTestConfig,
  'syntax-typescript&library-react': syntaxTypescriptLibraryReactConfig,
  'syntax-typescript-layout': syntaxTypescriptLayoutConfig,
}
