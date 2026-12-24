/* eslint-disable max-lines -- TODO: Could be splitted in subparts */

import path from 'node:path'
import process from 'node:process'

import typescriptEslint from 'typescript-eslint'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'
import { getRuleConfig, overrideBaseConfigRule, REMOVE } from '../../../utilities.ts'

import { eslintJavascriptConfig } from '../eslint/language-javascript.ts'


const ARRAY_SIMPLE = 'array-simple'

export const typescriptConfig: FixedLinterConfig = {
  // files: ['*.ts', '*.tsx', '*.mts', '*.cts'],

  languageOptions: {
    parser: typescriptEslint.parser,
    // Might be exported to environment
    parserOptions: {
      project: path.resolve(process.cwd(), 'tsconfig.json'),
      warnOnUnsupportedTypeScriptVersion: true,
    },
  },

  plugins: {
    '@typescript-eslint': typescriptEslint.plugin,
  },

  rules: {
    // TypeScript rules
    '@typescript-eslint/adjacent-overload-signatures': [ERROR, {
      ignoreAccessors: false,
    }],
    '@typescript-eslint/array-type': [ERROR, {
      default: ARRAY_SIMPLE,
      readonly: ARRAY_SIMPLE,
    }],
    '@typescript-eslint/await-thenable': [ERROR, {
      allowMixedPromiseArrays: false,
    }],
    '@typescript-eslint/ban-ts-comment': [ERROR, {
      // Configured value
      'minimumDescriptionLength': 12,
      'ts-check': false,
      // Configured value
      'ts-expect-error': { descriptionFormat: String.raw`^: TS\d+ because .+$` },
      'ts-ignore': true,
      'ts-nocheck': true,
    }],
    '@typescript-eslint/ban-tslint-comment': [ERROR],
    // Should be 'getters' when used in an publicly exposed lib
    '@typescript-eslint/class-literal-property-style': [ERROR, 'fields'],
    '@typescript-eslint/consistent-generic-constructors': [ERROR, 'constructor'],
    // Might be debatable, see: https://stackoverflow.com/questions/54100025/difference-between-index-signature-and-record-for-empty-object
    '@typescript-eslint/consistent-indexed-object-style': [ERROR, 'index-signature'],
    '@typescript-eslint/consistent-return': getRuleConfig('consistent-return', eslintJavascriptConfig),
    '@typescript-eslint/consistent-type-assertions': [ERROR, {
      arrayLiteralTypeAssertions: 'allow',
      assertionStyle: 'as',
      objectLiteralTypeAssertions: 'allow',
    }],
    '@typescript-eslint/consistent-type-definitions': [ERROR, 'type'],
    '@typescript-eslint/consistent-type-exports': [ERROR, {
      fixMixedExportsWithInlineTypeSpecifier: false,
    }],
    '@typescript-eslint/consistent-type-imports': [ERROR, {
      disallowTypeAnnotations: true,
      fixStyle: 'separate-type-imports',
      prefer: 'type-imports',
    }],
    // Disabled because TypeScript can infer the return types on its own. Should be used as a way to optimize type checking
    '@typescript-eslint/explicit-function-return-type': [OFF, {
      allowConciseArrowFunctionExpressionsStartingWithVoid: false,
      allowDirectConstAssertionInArrowFunctions: true,
      allowedNames: [],
      allowExpressions: false,
      allowFunctionsWithoutTypeParameters: false,
      allowHigherOrderFunctions: true,
      allowIIFEs: false,
      allowTypedFunctionExpressions: true,
    }],
    // Should probably be tweaked in the future
    '@typescript-eslint/explicit-member-accessibility': [ERROR, {
      accessibility: 'explicit',
      ignoredMethodNames: [],
      overrides: {
        accessors: 'explicit',
        constructors: 'explicit',
        methods: 'explicit',
        parameterProperties: 'explicit',
        properties: 'explicit',
      },
    }],
    // Disabled because TypeScript can infer the return types on its own. Should be used as a way to optimize type checking
    '@typescript-eslint/explicit-module-boundary-types': [OFF, {
      allowArgumentsExplicitlyTypedAsAny: false,
      allowDirectConstAssertionInArrowFunctions: true,
      allowedNames: [],
      allowHigherOrderFunctions: true,
      allowOverloadFunctions: false,
      allowTypedFunctionExpressions: true,
    }],
    // Should probably be tweaked in the future
    '@typescript-eslint/member-ordering': [ERROR, {

      classes: [],
      classExpressions: [],
      default: [
        // Index signature
        'signature',
        'call-signature',

        // Fields
        'public-static-field',
        'protected-static-field',
        'private-static-field',
        '#private-static-field',

        'public-decorated-field',
        'protected-decorated-field',
        'private-decorated-field',

        'public-instance-field',
        'protected-instance-field',
        'private-instance-field',
        '#private-instance-field',

        'public-abstract-field',
        'protected-abstract-field',

        'public-field',
        'protected-field',
        'private-field',
        '#private-field',

        'static-field',
        'instance-field',
        'abstract-field',

        'decorated-field',

        'field',

        // Static initialization
        'static-initialization',

        // Constructors
        'public-constructor',
        'protected-constructor',
        'private-constructor',

        'constructor',

        // Getters
        'public-static-get',
        'protected-static-get',
        'private-static-get',
        '#private-static-get',

        'public-decorated-get',
        'protected-decorated-get',
        'private-decorated-get',

        'public-instance-get',
        'protected-instance-get',
        'private-instance-get',
        '#private-instance-get',

        'public-abstract-get',
        'protected-abstract-get',

        'public-get',
        'protected-get',
        'private-get',
        '#private-get',

        'static-get',
        'instance-get',
        'abstract-get',

        'decorated-get',

        'get',

        // Setters
        'public-static-set',
        'protected-static-set',
        'private-static-set',
        '#private-static-set',

        'public-decorated-set',
        'protected-decorated-set',
        'private-decorated-set',

        'public-instance-set',
        'protected-instance-set',
        'private-instance-set',
        '#private-instance-set',

        'public-abstract-set',
        'protected-abstract-set',

        'public-set',
        'protected-set',
        'private-set',
        '#private-set',

        'static-set',
        'instance-set',
        'abstract-set',

        'decorated-set',

        'set',

        // Methods
        'public-static-method',
        'protected-static-method',
        'private-static-method',
        '#private-static-method',

        'public-decorated-method',
        'protected-decorated-method',
        'private-decorated-method',

        'public-instance-method',
        'protected-instance-method',
        'private-instance-method',
        '#private-instance-method',

        'public-abstract-method',
        'protected-abstract-method',

        'public-method',
        'protected-method',
        'private-method',
        '#private-method',

        'static-method',
        'instance-method',
        'abstract-method',

        'decorated-method',

        'method',
      ],
      interfaces: [],
      typeLiterals: [],
    }],
    '@typescript-eslint/method-signature-style': [ERROR, 'property'],
    // Should probably be tweaked in the future
    '@typescript-eslint/naming-convention': [ERROR,
      // Configured values
      {
        selector: 'default',
        format: ['camelCase'],
        leadingUnderscore: 'allow',
        trailingUnderscore: 'allow',
      },

      {
        selector: 'variable',
        format: ['camelCase', 'UPPER_CASE'],
        leadingUnderscore: 'allow',
        trailingUnderscore: 'allow',
      },

      {
        selector: 'objectLiteralProperty',
        format: ['camelCase', 'UPPER_CASE'],
        leadingUnderscore: 'forbid',
        trailingUnderscore: 'forbid',
      },

      {
        // A name that needs quotes, such as an HTTP header, has no casing to follow
        selector: ['objectLiteralMethod', 'objectLiteralProperty'],
        // eslint-disable-next-line unicorn/no-null -- Required by the rule schema
        format: null,
        modifiers: ['requiresQuotes'],
      },

      {
        selector: 'typeLike',
        format: ['PascalCase'],
      },

      {
        // Default and namespace imports take the casing of what they import, such as a class
        selector: 'import',
        format: ['camelCase', 'PascalCase'],
      },
    ],
    '@typescript-eslint/no-base-to-string': [ERROR, {
      // Configured value
      checkUnknown: true,
      ignoredTypeNames: ['Error', 'RegExp', 'URL', 'URLSearchParams'],
    }],
    '@typescript-eslint/no-confusing-non-null-assertion': [ERROR],
    '@typescript-eslint/no-confusing-void-expression': [ERROR, {
      ignoreArrowShorthand: false,
      ignoreVoidOperator: false,
      ignoreVoidReturningFunctions: false,
    }],
    '@typescript-eslint/no-deprecated': [ERROR, {
      allow: [],
    }],
    '@typescript-eslint/no-duplicate-enum-values': [ERROR],
    '@typescript-eslint/no-duplicate-type-constituents': [ERROR, {
      ignoreIntersections: false,
      ignoreUnions: false,
    }],
    '@typescript-eslint/no-dynamic-delete': [ERROR],
    '@typescript-eslint/no-empty-object-type': [ERROR, {
      allowInterfaces: 'never',
      allowObjectTypes: 'never',
      // allowWithName: '',
    }],
    '@typescript-eslint/no-explicit-any': [ERROR, {
      fixToUnknown: false,
      ignoreRestArgs: false,
    }],
    '@typescript-eslint/no-extra-non-null-assertion': [ERROR],
    '@typescript-eslint/no-extraneous-class': [ERROR, {
      allowConstructorOnly: false,
      allowEmpty: false,
      allowStaticOnly: false,
      allowWithDecorator: false,
    }],
    '@typescript-eslint/no-floating-promises': [ERROR, {
      ignoreIIFE: false,
      ignoreVoid: true,
    }],
    '@typescript-eslint/no-for-in-array': [ERROR],
    '@typescript-eslint/no-generated-empty-object-type': [ERROR],
    '@typescript-eslint/no-import-type-side-effects': [ERROR],
    '@typescript-eslint/no-inferrable-types': [ERROR, {
      ignoreParameters: false,
      ignoreProperties: false,
    }],
    '@typescript-eslint/no-invalid-void-type': [ERROR, {
      allowAsThisParameter: false,
      // Configured value
      allowInGenericTypeArguments: false,
    }],
    // OFF as the 'sonarjs/void-use' rule reports every `void` but those of promises, these included
    '@typescript-eslint/no-meaningless-void-operator': [OFF, {
      // Configured value
      checkNever: true,
    }],
    '@typescript-eslint/no-misused-new': [ERROR],
    '@typescript-eslint/no-misused-promises': [ERROR, {
      checksConditionals: true,
      checksSpreads: true,
      checksVoidReturn: {
        arguments: true,
        attributes: true,
        properties: true,
        returns: true,
        variables: true,
      },
    }],
    '@typescript-eslint/no-misused-spread': [ERROR, {
      allow: [],
    }],
    '@typescript-eslint/no-mixed-enums': [ERROR],
    '@typescript-eslint/no-namespace': [ERROR, {
      allowDeclarations: false,
      // Configured value
      allowDefinitionFiles: false,
    }],
    '@typescript-eslint/no-non-null-asserted-nullish-coalescing': [ERROR],
    '@typescript-eslint/no-non-null-asserted-optional-chain': [ERROR],
    '@typescript-eslint/no-non-null-assertion': [ERROR],
    '@typescript-eslint/no-redundant-type-constituents': [ERROR],
    // Might be disabled for CommonJS context
    '@typescript-eslint/no-require-imports': [ERROR, {
      allow: [],
      allowAsImport: false,
    }],
    '@typescript-eslint/no-this-alias': [ERROR, {
      allowDestructuring: true,
      allowedNames: [],
    }],
    '@typescript-eslint/no-unnecessary-boolean-literal-compare': [ERROR, {
      allowComparingNullableBooleansToFalse: true,
      allowComparingNullableBooleansToTrue: true,
    }],
    '@typescript-eslint/no-unnecessary-condition': [ERROR, {
      allowConstantLoopConditions: 'never',
      allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing: false,
      // Configured value
      checkTypePredicates: true,
    }],
    '@typescript-eslint/no-unnecessary-parameter-property-assignment': [ERROR],
    '@typescript-eslint/no-unnecessary-qualifier': [ERROR],
    '@typescript-eslint/no-unnecessary-template-expression': [ERROR],
    '@typescript-eslint/no-unnecessary-type-arguments': [ERROR],
    '@typescript-eslint/no-unnecessary-type-assertion': [ERROR, {
      checkLiteralConstAssertions: true,
      typesToIgnore: [],
    }],
    '@typescript-eslint/no-unnecessary-type-constraint': [ERROR],
    '@typescript-eslint/no-unnecessary-type-conversion': [ERROR],

    /**
     * This rule could have unexpected behavior
     * @see: https://typescript-eslint.io/rules/no-unnecessary-type-parameters
     */
    '@typescript-eslint/no-unnecessary-type-parameters': [ERROR],

    '@typescript-eslint/no-unsafe-argument': [ERROR],
    '@typescript-eslint/no-unsafe-assignment': [ERROR],
    '@typescript-eslint/no-unsafe-call': [ERROR],
    '@typescript-eslint/no-unsafe-class-instance-assignment': [ERROR],
    '@typescript-eslint/no-unsafe-declaration-merging': [ERROR],
    '@typescript-eslint/no-unsafe-enum-assignment': [ERROR],
    '@typescript-eslint/no-unsafe-enum-comparison': [ERROR],
    '@typescript-eslint/no-unsafe-function-type': [ERROR],
    '@typescript-eslint/no-unsafe-member-access': [ERROR, {
      allowOptionalChaining: false,
    }],
    '@typescript-eslint/no-unsafe-operand': [ERROR],
    '@typescript-eslint/no-unsafe-return': [ERROR],
    '@typescript-eslint/no-unsafe-type-assertion': [ERROR],
    '@typescript-eslint/no-unsafe-unary-minus': [ERROR],
    '@typescript-eslint/no-unused-destructure-type-properties': [ERROR],
    '@typescript-eslint/no-unused-private-class-members': [ERROR],
    '@typescript-eslint/no-useless-default-assignment': [ERROR, {
      allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing: false,
    }],
    '@typescript-eslint/no-useless-empty-export': [ERROR],
    '@typescript-eslint/no-wrapper-object-types': [ERROR],
    '@typescript-eslint/non-nullable-type-assertion-style': [ERROR],
    '@typescript-eslint/only-throw-error': [ERROR, {
      allowRethrowing: true,
      allowThrowingAny: false,
      allowThrowingUnknown: false,
    }],
    '@typescript-eslint/parameter-properties': [ERROR, {
      allow: [],
      prefer: 'class-property',
    }],
    '@typescript-eslint/prefer-as-const': [ERROR],

    /**
     * Disabled object VariableDeclarator
     * It decrease readability for things like the following:
     * `const type = node.data[params.handleType === 'source' ? 'outputs' : 'inputs'][handleId].type`
     */
    '@typescript-eslint/prefer-destructuring': [ERROR, {
      /* eslint-disable @typescript-eslint/naming-convention -- AST Nodes */
      // Configured value
      AssignmentExpression: {
        array: true,
        object: true,
      },
      // Configured value
      VariableDeclarator: {
        array: true,
        object: false,
      },
      /* eslint-enable @typescript-eslint/naming-convention */
    }, {
      // Configured value
      enforceForDeclarationWithTypeAnnotation: true,
      // Default value, as enabled it reports every assignment to a property, whose destructuring 'unicorn/no-unreadable-object-destructuring' forbids
      enforceForRenamedProperties: false,
    }],

    '@typescript-eslint/prefer-enum-initializers': [ERROR],
    '@typescript-eslint/prefer-find': [ERROR],
    '@typescript-eslint/prefer-for-of': [ERROR],
    '@typescript-eslint/prefer-function-type': [ERROR],
    '@typescript-eslint/prefer-includes': [ERROR],
    '@typescript-eslint/prefer-literal-enum-member': [ERROR, {
      allowBitwiseExpressions: false,
    }],
    '@typescript-eslint/prefer-namespace-keyword': [ERROR],
    '@typescript-eslint/prefer-nullish-coalescing': [ERROR, {
      allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing: false,
      ignoreBooleanCoercion: false,
      ignoreConditionalTests: false,
      ignoreIfStatements: false,
      ignoreMixedLogicalExpressions: false,
      ignorePrimitives: {
        bigint: false,
        boolean: false,
        number: false,
        string: false,
      },
      ignoreTernaryTests: false,
    }],
    '@typescript-eslint/prefer-optional-chain': [ERROR, {
      // Configured value
      allowPotentiallyUnsafeFixesThatModifyTheReturnTypeIKnowWhatImDoing: true,
      checkAny: true,
      checkBigInt: true,
      checkBoolean: true,
      checkNumber: true,
      checkString: true,
      checkUnknown: true,
      requireNullish: false,
    }],
    // OFF as the '@typescript-eslint/naming-convention' rule checks the same names, and their form
    'camelcase': [OFF],
    'consistent-return': [OFF],
    // OFF as '@typescript-eslint/switch-exhaustiveness-check' requires every case of a union, and a default for other types
    'default-case': [OFF],
    'no-throw-literal': [OFF],
    'no-unused-private-class-members': [OFF],
    'prefer-destructuring': [OFF],
    ...overrideBaseConfigRule('@typescript-eslint/prefer-promise-reject-errors', {
      // Configured value
      allowThrowingAny: false,
      // Configured value
      allowThrowingUnknown: false,
    }),
    '@typescript-eslint/class-methods-use-this': [ERROR, {
      enforceForClassFields: true,
      exceptMethods: [],
      // An interface may require methods that don't need `this`
      ignoreClassesThatImplementAnInterface: 'public-fields',
      ignoreOverrideMethods: false,
    }],

    '@typescript-eslint/default-param-last': [ERROR],
    '@typescript-eslint/dot-notation': [ERROR, {
      allowIndexSignaturePropertyAccess: false,
      allowKeywords: true,
      allowPattern: '',
      allowPrivateClassPropertyAccess: false,
      allowProtectedClassPropertyAccess: false,
    }],
    '@typescript-eslint/init-declarations': [ERROR, 'always'],
    '@typescript-eslint/prefer-readonly': [ERROR, {
      onlyInlineLambdas: false,
    }],

    /**
     * OFF as it is very painful to always have to type 'readonly' in front of every parameter.
     * Some complex types need a lot of work to be declared as read only
     * (e.g.: `ReadonlyDeep<DragEvent<HTMLDivElement>>` is not well enough).
     * The 'no-param-reassign` rule with its `props` option set to true prevents us to mutate parameters.
     * Note that discussions are ongoing to make it the default behavior though.
     * See: https://github.com/microsoft/TypeScript/issues/42357
     */
    '@typescript-eslint/prefer-readonly-parameter-types': [OFF, {
      allow: [],
      checkParameterProperties: true,
      ignoreInferredTypes: false,
      treatMethodsAsReadonly: false,
    }],
    '@typescript-eslint/prefer-reduce-type-parameter': [ERROR],
    // Disabled because it enforces an inconsistent way to use regex depending on flags usage
    '@typescript-eslint/prefer-regexp-exec': [OFF],
    '@typescript-eslint/prefer-return-this-type': [ERROR],
    '@typescript-eslint/prefer-string-starts-ends-with': [ERROR, {
      allowSingleElementEquality: 'never',
    }],
    '@typescript-eslint/promise-function-async': [ERROR, {
      allowAny: true,
      allowedPromiseNames: [],
      checkArrowFunctions: true,
      checkFunctionDeclarations: true,
      checkFunctionExpressions: true,
      checkMethodDeclarations: true,
    }],
    '@typescript-eslint/related-getter-setter-pairs': [ERROR],
    '@typescript-eslint/require-array-sort-compare': [ERROR, {
      ignoreStringArrays: true,
    }],
    '@typescript-eslint/restrict-plus-operands': [ERROR, {
      // Configured value
      allowAny: false,
      // Configured value
      allowBoolean: false,
      // Configured value
      allowNullish: false,
      // Configured value
      allowNumberAndString: false,
      // Configured value
      allowRegExp: false,
      skipCompoundAssignments: false,
    }],
    '@typescript-eslint/restrict-template-expressions': [ERROR, {
      // Configured value
      allowAny: false,
      allowBoolean: true,
      allowNever: false,
      // Configured value
      allowNullish: false,
      allowNumber: true,
      allowRegExp: true,
    }],
    '@typescript-eslint/strict-boolean-expressions': [ERROR, {
      allowAny: false,
      allowEnum: false,
      allowNullableBoolean: false,
      allowNullableEnum: false,
      allowNullableNumber: false,
      allowNullableObject: true,
      allowNullableString: false,
      allowNumber: true,
      allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing: false,
      allowString: true,
    }],
    '@typescript-eslint/strict-void-return': [ERROR, {
      allowReturnAny: false,
    }],
    '@typescript-eslint/switch-exhaustiveness-check': [ERROR, {
      allowDefaultCaseForExhaustiveSwitch: true,
      // Configured value
      considerDefaultExhaustiveForUnions: true,
      // Configured value
      defaultCaseCommentPattern: '^no default -- [A-Z].+$',
      // Configured value
      requireDefaultForNonUnion: true,
    }],
    '@typescript-eslint/triple-slash-reference': [ERROR, {
      // Configured value
      lib: 'never',
      path: 'never',
      // Configured value
      types: 'never',
    }],
    '@typescript-eslint/unbound-method': [ERROR, {
      ignoreStatic: false,
    }],
    '@typescript-eslint/unified-signatures': [ERROR, {
      ignoreDifferentlyNamedParameters: false,
      ignoreOverloadsWithDifferentJSDoc: false,
    }],
    // Extension rules
    'class-methods-use-this': [OFF],
    'default-param-last': [OFF],
    'dot-notation': [OFF],
    'init-declarations': [OFF],
    ...overrideBaseConfigRule('@typescript-eslint/max-params', {
      // `@typescript-eslint` has no counterpart for this option, `countVoidThis` says the same thing
      countThis: REMOVE,
      countVoidThis: false,
    }),
    '@typescript-eslint/no-array-constructor': [ERROR],
    '@typescript-eslint/no-array-delete': [ERROR],
    '@typescript-eslint/no-dupe-class-members': [OFF],
    '@typescript-eslint/no-empty-function': [ERROR, {
      allow: [],
    }],
    '@typescript-eslint/no-implied-eval': [ERROR],
    '@typescript-eslint/no-invalid-this': [OFF, {
      // Configured value
      capIsConstructor: false,
    }],
    'no-array-constructor': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-dupe-class-members': [OFF],
    // Might be tweaked in the future
    'no-empty-function': [OFF],
    'no-implied-eval': [OFF],
    // Disabled as TypeScript compiler already checks this with the `noImplicitThis` option
    'no-invalid-this': [OFF],
    // Might be tweaked for comfort in the future
    ...overrideBaseConfigRule('@typescript-eslint/no-magic-numbers', {
      ignoreEnums: false,
      ignoreNumericLiteralTypes: false,
      ignoreReadonlyClassProperties: false,
      // Configured value
      ignoreTypeIndexes: true,
    }),
    '@typescript-eslint/no-redeclare': [OFF, {
      builtinGlobals: true,
      ignoreDeclarationMerge: true,
    }],
    '@typescript-eslint/no-restricted-types': [ERROR, {
      /**
       * Restriction of wrapper object types are handled by the @typescript-eslint/no-wrapper-object-types rule
       * Restriction of `{}` type is handled by the @typescript-eslint/no-empty-object-type rule
       * Restriction of the `Function` wrapper type is handled by the @typescript-eslint/no-unsafe-function-type rule
       * types: {
       *   TypeName: {
       *     message: '',
       *     fixWith: '',
       *     suggest: [''],
       *   },
       * },
       */
    }],
    '@typescript-eslint/no-shadow': [ERROR, {
      /* TODO: We might want to find a way to enforce the use of 'window.property' to use global */
      // Configured value
      allow: [
        'Buffer',
        'process',
        'TextDecoder',
        'TextEncoder',
        'URL',
        'URLSearchParams',
      ],
      // Configured value
      builtinGlobals: true,
      // Configured value
      hoist: 'all',
      // Configured value
      ignoreFunctionTypeParameterNameValueShadow: false,
      ignoreOnInitialization: false,
      ignoreTypeValueShadow: true,
    }],
    '@typescript-eslint/no-unused-expressions': [ERROR, {
      allowShortCircuit: false,
      allowTaggedTemplates: false,
      allowTernary: false,
      // Configured value
      enforceForJSX: true,
    }],
    // Might be tweaked in the future
    '@typescript-eslint/no-unused-vars': [ERROR, {
      args: 'after-used',
      argsIgnorePattern: '',
      caughtErrors: 'all',
      caughtErrorsIgnorePattern: '',
      destructuredArrayIgnorePattern: '',
      enableAutofixRemoval: {
        // Configured value
        imports: true,
      },
      ignoreClassWithStaticInitBlock: false,
      ignoreRestSiblings: false,
      ignoreUsingDeclarations: false,
      reportUsedIgnorePattern: false,
      vars: 'all',
      varsIgnorePattern: '',
    }],
    '@typescript-eslint/no-use-before-define': [ERROR, {
      // Configured value
      allowNamedExports: true,
      // Configured value
      classes: false,
      // Configured value
      enums: true,
      // Configured value
      functions: false,
      // Configured value
      ignoreTypeReferences: true,
      // Configured value
      typedefs: true,
      // Configured value
      variables: false,
    }],
    '@typescript-eslint/no-useless-constructor': [ERROR],
    // OFF as '@typescript-eslint/promise-function-async' requires `async` on a function returning a promise, even one with nothing to await
    '@typescript-eslint/require-await': [OFF],
    '@typescript-eslint/return-await': [ERROR, 'in-try-catch'],
    '@typescript-eslint/use-unknown-in-catch-callback-variable': [ERROR],
    // Disabled as TypeScript compiler already checks this
    'constructor-super': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-const-assign': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-dupe-args': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-dupe-keys': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-func-assign': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-obj-calls': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-redeclare': [OFF],
    'no-return-await': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-setter-return': [OFF],
    'no-shadow': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-this-before-super': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-undef': [OFF],
    // Disabled as TypeScript compiler already checks this
    'no-unsafe-negation': [OFF],
    'no-unused-expressions': [OFF],
    'no-unused-vars': [OFF],
    'no-use-before-define': [OFF],
    'no-useless-constructor': [OFF],
    'require-await': [OFF],
  },
}

/* eslint-enable */
