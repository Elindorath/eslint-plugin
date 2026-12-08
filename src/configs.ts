import { environmentBrowserConfig } from './configs/environment-browser.ts'
import { environmentNodeConfig } from './configs/environment-node.ts'
import { environmentNodeFileTypeTestConfig } from './configs/environment-node&file-type-test.ts'
import { environmentNodeSourceTypeCommonJsConfig } from './configs/environment-node-source-type-commonjs.ts'
import { fileTypeDeclarationConfig } from './configs/file-type-declaration.ts'
import { fileTypePackageJsonLanguageJsonConfig } from './configs/file-type-package-json&language-json.ts'
import { fileTypeTestConfig } from './configs/file-type-test.ts'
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
import { libraryEslintPluginConfig } from './configs/library-eslint-plugin.ts'
import { libraryEslintPluginSyntaxTypescriptConfig } from './configs/library-eslint-plugin&syntax-typescript.ts'
import { libraryI18nextConfig } from './configs/library-i18next.ts'
import { libraryJestConfig } from './configs/library-jest.ts'
import { libraryJestSyntaxTypescriptConfig } from './configs/library-jest&syntax-typescript.ts'
import { libraryJestDomConfig } from './configs/library-jest-dom.ts'
import { libraryJestExtendedConfig } from './configs/library-jest-extended.ts'
import { libraryJestExtendedLibraryVitestConfig } from './configs/library-jest-extended&library-vitest.ts'
import { libraryJestLayoutConfig } from './configs/library-jest-layout.ts'
import { libraryNestjsConfig } from './configs/library-nestjs.ts'
import { libraryNestjsSyntaxTypescriptConfig } from './configs/library-nestjs&syntax-typescript.ts'
import { libraryNestjsSwaggerConfig } from './configs/library-nestjs-swagger.ts'
import { libraryNestjsSwaggerSyntaxTypescriptConfig } from './configs/library-nestjs-swagger&syntax-typescript.ts'
import { libraryPostgresqlConfig } from './configs/library-postgresql.ts'
import { libraryReactConfig } from './configs/library-react.ts'
import { libraryReactEnvironmentBrowserConfig } from './configs/library-react&environment-browser.ts'
import { libraryReactLibraryTanstackQueryConfig } from './configs/library-react&library-tanstack-query.ts'
import { libraryReactNativeSyntaxJsxConfig } from './configs/library-react-native&syntax-jsx.ts'
import { libraryTanstackQueryConfig } from './configs/library-tanstack-query.ts'
import { libraryTanstackQuerySyntaxTypescriptConfig } from './configs/library-tanstack-query&syntax-typescript.ts'
import { libraryVitestConfig } from './configs/library-vitest.ts'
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
import { syntaxTypescriptFileTypeTestConfig } from './configs/syntax-typescript&file-type-test.ts'
import { syntaxTypescriptLibraryReactConfig } from './configs/syntax-typescript&library-react.ts'
import { syntaxTypescriptLayoutConfig } from './configs/syntax-typescript-layout.ts'

export const configs = {
  'environment-browser': environmentBrowserConfig,
  'environment-node': environmentNodeConfig,
  'environment-node&file-type-test': environmentNodeFileTypeTestConfig,
  'environment-node-source-type-commonjs': environmentNodeSourceTypeCommonJsConfig,
  'file-type-declaration': fileTypeDeclarationConfig,
  'file-type-package-json&language-json': fileTypePackageJsonLanguageJsonConfig,
  'file-type-test': fileTypeTestConfig,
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
  'library-eslint-plugin': libraryEslintPluginConfig,
  'library-eslint-plugin&syntax-typescript': libraryEslintPluginSyntaxTypescriptConfig,
  'library-i18next': libraryI18nextConfig,
  'library-jest': libraryJestConfig,
  'library-jest&syntax-typescript': libraryJestSyntaxTypescriptConfig,
  'library-jest-dom': libraryJestDomConfig,
  'library-jest-extended': libraryJestExtendedConfig,
  'library-jest-extended&library-vitest': libraryJestExtendedLibraryVitestConfig,
  'library-jest-layout': libraryJestLayoutConfig,
  'library-nestjs': libraryNestjsConfig,
  'library-nestjs&syntax-typescript': libraryNestjsSyntaxTypescriptConfig,
  'library-nestjs-swagger': libraryNestjsSwaggerConfig,
  'library-nestjs-swagger&syntax-typescript': libraryNestjsSwaggerSyntaxTypescriptConfig,
  'library-postgresql': libraryPostgresqlConfig,
  'library-react': libraryReactConfig,
  'library-react&environment-browser': libraryReactEnvironmentBrowserConfig,
  'library-react&library-tanstack-query': libraryReactLibraryTanstackQueryConfig,
  'library-react-native&syntax-jsx': libraryReactNativeSyntaxJsxConfig,
  'library-tanstack-query': libraryTanstackQueryConfig,
  'library-tanstack-query&syntax-typescript': libraryTanstackQuerySyntaxTypescriptConfig,
  'library-vitest': libraryVitestConfig,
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
  'syntax-typescript&file-type-test': syntaxTypescriptFileTypeTestConfig,
  'syntax-typescript&library-react': syntaxTypescriptLibraryReactConfig,
  'syntax-typescript-layout': syntaxTypescriptLayoutConfig,
}
