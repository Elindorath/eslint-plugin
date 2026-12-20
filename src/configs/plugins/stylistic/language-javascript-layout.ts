/* eslint-disable max-lines -- TODO: Might be splitted */
import stylisticPlugin from '@stylistic/eslint-plugin'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


const CODE_MAX_LEN = 180
const TAB_WIDTH = 2
const INDENT_SPACE_COUNT = 2
const ALWAYS_MULTILINE = 'always-multiline'
const BLOCK_LIKE = 'block-like'
const SINGLELINE_TYPE = 'singleline-type'

export const stylisticJavascriptLayoutConfig: FixedLinterConfig = {
  plugins: {
    '@stylistic': stylisticPlugin,
  },

  /**
   * This plugin was a combination of 4 different plugins:
   *   - @stylistic/eslint-plugin-js
   *   - @stylistic/eslint-plugin-ts
   *   - @stylistic/eslint-plugin-jsx
   *   - @stylistic/eslint-plugin-plus
   * TODO: We might want to split the configuration tailored for each syntax
   */

  rules: {
    '@stylistic/arrow-parens': [ERROR, 'always', {}],
    '@stylistic/arrow-spacing': [ERROR, {
      after: true,
      before: true,
    }],
    '@stylistic/block-spacing': [ERROR, 'always'],
    '@stylistic/brace-style': [ERROR, '1tbs', {
      allowSingleLine: false,
    }],
    '@stylistic/comma-dangle': [ERROR, {
      // Configured value
      arrays: ALWAYS_MULTILINE,
      // Configured value
      exports: ALWAYS_MULTILINE,
      // Configured value
      functions: 'only-multiline',
      // Configured value
      imports: ALWAYS_MULTILINE,
      // Configured value
      objects: ALWAYS_MULTILINE,
    }],
    '@stylistic/comma-spacing': [ERROR, {
      after: true,
      before: false,
    }],
    '@stylistic/comma-style': [ERROR, 'last', {
      exceptions: {
        /* eslint-disable @typescript-eslint/naming-convention -- AST Nodes */
        ArrayExpression: false,
        ArrayPattern: false,
        ArrowFunctionExpression: false,
        CallExpression: false,
        ClassDeclaration: false,
        ClassExpression: false,
        ExportAllDeclaration: false,
        ExportNamedDeclaration: false,
        FunctionDeclaration: false,
        FunctionExpression: false,
        ImportDeclaration: false,
        ImportExpression: false,
        NewExpression: false,
        ObjectExpression: false,
        ObjectPattern: false,
        SequenceExpression: false,
        TSCallSignatureDeclaration: false,
        TSConstructorType: false,
        TSConstructSignatureDeclaration: false,
        TSDeclareFunction: false,
        TSEmptyBodyFunctionExpression: false,
        TSEnumBody: false,
        TSFunctionType: false,
        TSIndexSignature: false,
        TSInterfaceBody: false,
        TSInterfaceDeclaration: false,
        TSMethodSignature: false,
        TSTupleType: false,
        TSTypeLiteral: false,
        TSTypeParameterDeclaration: false,
        TSTypeParameterInstantiation: false,
        VariableDeclaration: false,
        /* eslint-enable @typescript-eslint/naming-convention */
      },
    }],
    '@stylistic/computed-property-spacing': [ERROR, 'never', {
      enforceForClassMembers: true,
    }],
    // TODO: might be configured by kind of blocks, notably to handle declaring noop function
    '@stylistic/curly-newline': [ERROR, {
      minElements: 0,
      // Group overrides
      // eslint-disable-next-line @typescript-eslint/naming-convention -- Required option format
      ClassBody: { minElements: 1 },
    }],
    '@stylistic/dot-location': [ERROR, 'property'],
    '@stylistic/eol-last': [ERROR, 'always'],
    // OFF as it is experimental and overlaps the JSX props rules already configured
    '@stylistic/exp-jsx-props-style': [OFF],
    '@stylistic/function-call-spacing': [ERROR, 'never'],
    '@stylistic/generator-star-spacing': [ERROR, {
      // Configured value
      after: true,
      // Configured value
      anonymous: {
        after: true,
        before: false,
      },
      // Configured value
      before: false,
      // Configured value
      method: {
        after: true,
        before: false,
      },
      // Configured value
      named: {
        after: true,
        before: false,
      },
      // Configured value
      shorthand: {
        after: true,
        before: false,
      },
    }],
    '@stylistic/implicit-arrow-linebreak': [ERROR, 'beside'],
    '@stylistic/indent': [ERROR, INDENT_SPACE_COUNT, {
      assignmentOperator: 1,
      flatTernaryExpressions: false,
      ignoreComments: false,
      ignoredNodes: [],
      jsx: INDENT_SPACE_COUNT,
      /* eslint-disable @typescript-eslint/naming-convention -- AST Nodes */
      // Configured value
      offsetTernaryExpressions: {
        AwaitExpression: true,
        CallExpression: true,
        NewExpression: true,
      },
      /* eslint-enable @typescript-eslint/naming-convention */
      outerIIFEBody: 1,

      /* ----- AST Node specifics ----- */
      /* eslint-disable @typescript-eslint/naming-convention -- AST Nodes */
      ArrayExpression: 1,
      CallExpression: {
        arguments: 1,
      },
      FunctionDeclaration: {
        body: 1,
        // Configured value
        parameters: 'first',
        // Configured value
        returnType: 0,
      },
      FunctionExpression: {
        body: 1,
        // Configured value
        parameters: 'first',
        // Configured value
        returnType: 0,
      },
      ImportDeclaration: 1,
      MemberExpression: 1,
      ObjectExpression: 1,
      StaticBlock: {
        body: 1,
      },
      // Configured value
      SwitchCase: 1,
      // Configured value
      VariableDeclarator: {
        const: 3,
        let: 2,
        using: 'first',
        var: 2,
      },
      /* eslint-enable @typescript-eslint/naming-convention */
    }],
    '@stylistic/indent-binary-ops': [ERROR, INDENT_SPACE_COUNT],
    '@stylistic/key-spacing': [ERROR, {
      multiLine: {
        afterColon: true,
        beforeColon: false,
        mode: 'strict',
      },
      singleLine: {
        afterColon: true,
        beforeColon: false,
        mode: 'strict',
      },
    }],
    '@stylistic/keyword-spacing': [ERROR, {
      after: true,
      before: true,
      overrides: {},
    }],
    '@stylistic/line-comment-position': [ERROR, {
      applyDefaultIgnorePatterns: true,
      // Default ignore patterns are: 'eslint', 'jshint', 'jslint', 'istanbul', 'global', 'exported', 'jscs', 'falls through'
      ignorePattern: '',
      position: 'above',
    }],
    '@stylistic/linebreak-style': [ERROR, 'unix'],
    '@stylistic/lines-around-comment': [ERROR, {
      // Configured value
      afterBlockComment: false,
      // Configured value
      afterHashbangComment: true,
      // Configured value
      afterLineComment: false,
      // Configured value
      allowArrayEnd: false,
      // Configured value
      allowArrayStart: true,
      // Configured value
      allowBlockEnd: false,
      // Configured value
      allowBlockStart: true,
      // Configured value
      allowClassEnd: false,
      // Configured value
      allowClassStart: true,
      // Configured value
      allowObjectEnd: false,
      // Configured value
      allowObjectStart: true,
      // Configured value
      applyDefaultIgnorePatterns: true,
      beforeBlockComment: true,
      // Configured value
      beforeLineComment: false,
      ignorePattern: '',
    }],
    '@stylistic/lines-between-class-members': [ERROR, 'always', {
      exceptAfterSingleLine: false,
    }],
    '@stylistic/list-style': [ERROR, {
      // Configured value
      empty: 'never',
      multiLine: {
        minItems: 0,
      },
      overrides: {
        '{}': {
          singleLine: {
            spacing: 'always',
          },
        },
      },
      singleLine: {
        maxItems: Number.POSITIVE_INFINITY,
        spacing: 'never',
      },
    }],
    '@stylistic/max-len': [ERROR, CODE_MAX_LEN, TAB_WIDTH, {
      // Configured value
      code: CODE_MAX_LEN,
      // Configured value
      comments: CODE_MAX_LEN,
      // Configured value
      ignoreComments: false,
      // Configured value
      ignorePattern: String.raw`^\s*it\(.+\{|Lorem ipsum.+;|mailto:.+;`,
      // Configured value
      ignoreRegExpLiterals: true,
      // Configured value, as cutting a string or a template literal hinders reading and searching it
      ignoreStrings: true,
      // Configured value, as cutting a string or a template literal hinders reading and searching it
      ignoreTemplateLiterals: true,
      // Configured value
      ignoreTrailingComments: true,
      // Configured value
      ignoreUrls: true,
      // Configured value
      tabWidth: TAB_WIDTH,
    }],
    '@stylistic/max-statements-per-line': [ERROR, {
      // Configured value
      max: 1,
    }],
    '@stylistic/multiline-comment-style': [ERROR, 'starred-block'],
    '@stylistic/multiline-ternary': [ERROR, ALWAYS_MULTILINE, {
      // Kind of undocumented
      ignoreJSX: false,
    }],
    '@stylistic/new-parens': [ERROR, 'always'],
    // OFF as breaking every chained call by depth alone hurts the readability of short chains
    '@stylistic/newline-per-chained-call': [OFF],
    '@stylistic/no-confusing-arrow': [ERROR, {
      allowParens: true,
      onlyOneSimpleParam: false,
    }],
    '@stylistic/no-extra-parens': [ERROR, 'all', {
      // Configured value
      allowParensAfterCommentPattern: '@type',
      // Configured value
      conditionalAssign: true,
      // Configured value
      enforceForFunctionPrototypeMethods: true,
      // Configured value
      enforceForSequenceExpressions: true,

      /*
       * Parentheses around a spread argument read as grouping, not as redundancy
       * Configured value
       */
      ignoredNodes: [
        'SpreadElement:has(> AssignmentExpression)',
        'SpreadElement:has(> AwaitExpression)',
        'SpreadElement:has(> BinaryExpression)',
        'SpreadElement:has(> ConditionalExpression)',
        'SpreadElement:has(> LogicalExpression)',
        'SpreadElement:has(> YieldExpression)',
        'ArrowFunctionExpression[body.type="ConditionalExpression"]',
      ],
      // Configured value
      ignoreJSX: 'multi-line',
      // Configured value
      nestedBinaryExpressions: false,
      // Configured value
      nestedConditionalExpressions: false,
      // Configured value
      returnAssign: true,
      // Configured value
      ternaryOperandBinaryExpressions: false,
    }],
    '@stylistic/no-extra-semi': [ERROR],
    '@stylistic/no-floating-decimal': [ERROR],
    '@stylistic/no-mixed-operators': [ERROR, {
      allowSamePrecedence: true,
      groups: [
        ['+', '-', '*', '/', '%', '**'],
        ['&', '|', '^', '~', '<<', '>>', '>>>'],
        ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
        // Configured value
        ['&&', '||', '??', '?:'],
        ['in', 'instanceof'],
      ],
    }],
    '@stylistic/no-mixed-spaces-and-tabs': [ERROR, 'smart-tabs'],
    '@stylistic/no-multi-spaces': [ERROR, {
      exceptions: {
        // eslint-disable-next-line @typescript-eslint/naming-convention -- AST Node
        Property: false,
      },
      ignoreEOLComments: false,
      includeTabs: true,
    }],
    '@stylistic/no-multiple-empty-lines': [ERROR, {
      max: 2,
      // Configured value
      maxBOF: 0,
      // Configured value
      maxEOF: 1,
    }],
    '@stylistic/no-tabs': [ERROR, {
      allowIndentationTabs: false,
    }],
    '@stylistic/no-trailing-spaces': [ERROR, {
      ignoreComments: false,
      skipBlankLines: false,
    }],
    '@stylistic/no-whitespace-before-property': [ERROR],
    '@stylistic/nonblock-statement-body-position': [ERROR, 'below', {
      // Configured value
      overrides: {
        do: 'below',
        else: 'below',
        for: 'below',
        if: 'below',
        while: 'below',
      },
    }],
    '@stylistic/one-var-declaration-per-line': [ERROR, 'always'],
    '@stylistic/operator-linebreak': [ERROR, 'before', {
      // Configured value
      overrides: {
        '%=': 'none',
        '&&=': 'none',
        '&=': 'none',
        '**=': 'none',
        '*=': 'none',
        '+=': 'none',
        '-=': 'none',
        '/=': 'none',
        '<<=': 'none',
        '=': 'none',
        '>>=': 'none',
        '>>>=': 'none',
        '??=': 'none',
        '^=': 'none',
        '|=': 'none',
        '||=': 'none',
      },
    }],
    '@stylistic/padded-blocks': [ERROR, {
      // Configured value
      blocks: 'never',
      // Configured value
      classes: 'always',
      // Configured value
      switches: 'never',
    }, {
      // Configured value
      allowSingleLineBlocks: false,
    }],
    '@stylistic/padding-line-between-statements': [ERROR,
      // jump, except as the first statement of a block, which has nothing before it
      { blankLine: 'always', next: ['break', 'continue', 'return', 'throw'], prev: '*' },
      // import
      { blankLine: 'always', next: '*', prev: ['import', 'require'] },
      { blankLine: 'any', next: ['import', 'require'], prev: ['import', 'require'] },
      // variable declaration
      { blankLine: 'always', next: '*', prev: ['const', 'let', 'var', 'using'] },
      { blankLine: 'always', next: ['const', 'let', 'var', 'using'], prev: ['*'] },
      { blankLine: 'any', next: ['const', 'let', 'var', 'using'], prev: ['const', 'let', 'var', 'using'] },
      // directive
      { blankLine: 'always', next: '*', prev: 'directive' },
      { blankLine: 'any', next: 'directive', prev: 'directive' },
      // type
      { blankLine: 'always', next: ['enum', 'interface', 'type'], prev: '*' },
      { blankLine: 'always', next: '*', prev: ['enum', 'interface', 'type'] },
      { blankLine: 'any', next: SINGLELINE_TYPE, prev: SINGLELINE_TYPE },
      // class, whose body isn't a block
      { blankLine: 'always', next: 'class', prev: '*' },
      { blankLine: 'always', next: '*', prev: 'class' },
      // export
      { blankLine: 'always', next: 'export', prev: '*' },
      { blankLine: 'always', next: '*', prev: 'export' },
      { blankLine: 'any', next: 'export', prev: 'export' },
      // block-like, which includes every `if` as `curly` requires braces, and exported functions as it comes after export
      { blankLine: 'always', next: BLOCK_LIKE, prev: '*' },
      { blankLine: 'always', next: '*', prev: BLOCK_LIKE },
      // function overloads, which 'perfectionist/sort-modules' keeps next to their implementation
      { blankLine: 'any', next: 'function', prev: 'function-overload' },
      // switch case, whose block body is block-like
      { blankLine: 'any', next: ['case', 'default'], prev: 'case' },

      /**
       * "block-like"
       * "block"
       * "break"
       * "case"
       * "class"
       * "const"
       * "continue"
       * "debugger"
       * "default"
       * "directive"
       * "do"
       * "empty"
       * "export"
       * "exports"
       * "expression"
       * "for"
       * "function"
       * "if"
       * "iife"
       * "import"
       * "interface"
       * "let"
       * "multiline-block-like"
       * "multiline-const"
       * "multiline-expression"
       * "multiline-let"
       * "multiline-var"
       * "require"
       * "return"
       * "singleline-const"
       * "singleline-let"
       * "singleline-var"
       * "switch"
       * "throw"
       * "try"
       * "type"
       * "using"
       * "var"
       * "while"
       * "with"
       */
    ],
    '@stylistic/quote-props': [ERROR, 'consistent-as-needed', {
      keywords: false,
      numbers: false,
      unnecessary: true,
    }],
    '@stylistic/quotes': [ERROR, 'single', {
      // Configured value
      allowTemplateLiterals: 'avoidEscape',
      // Configured value
      avoidEscape: true,
      ignoreStringLiterals: false,
    }],
    '@stylistic/rest-spread-spacing': [ERROR, 'never'],
    '@stylistic/semi': [ERROR, 'never', {
      // Configured value
      beforeStatementContinuationChars: 'never',
    }],
    '@stylistic/semi-spacing': [ERROR, {
      after: true,
      before: false,
    }],
    '@stylistic/semi-style': [ERROR, 'last'],
    '@stylistic/space-before-blocks': [ERROR, {
      classes: 'always',
      functions: 'always',
      keywords: 'always',
      modules: 'always',
    }],
    '@stylistic/space-before-function-paren': [ERROR, {
      anonymous: 'always',
      asyncArrow: 'always',
      catch: 'always',
      // Configured value
      named: 'never',
    }],
    '@stylistic/space-in-parens': [ERROR, 'never', {
      exceptions: [],
    }],
    '@stylistic/space-infix-ops': [ERROR, {
      ignoreOperators: [],
      ignoreTypes: false,
      int32Hint: false,
    }],
    '@stylistic/space-unary-ops': [ERROR, {
      nonwords: false,
      overrides: {},
      words: true,
    }],
    '@stylistic/spaced-comment': [ERROR, 'always', {
      // Configured value
      block: {
        balanced: true,
        exceptions: ['*'],
        markers: [],
      },
      // Configured value
      exceptions: [],
      // Configured value
      line: {
        exceptions: [],
        markers: [],
      },
      // Configured value
      markers: [],
    }],
    '@stylistic/switch-colon-spacing': [ERROR, {
      after: true,
      before: false,
    }],
    '@stylistic/template-curly-spacing': [ERROR, 'never'],
    '@stylistic/template-tag-spacing': [ERROR, 'never'],
    '@stylistic/wrap-iife': [ERROR, 'inside', {
      // Configured value
      functionPrototypeMethods: true,
    }],
    '@stylistic/wrap-regex': [ERROR],
    '@stylistic/yield-star-spacing': [ERROR, {
      after: true,
      before: false,
    }],
  },
}

/* eslint-enable */
