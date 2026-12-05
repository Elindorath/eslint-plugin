import stylisticPlugin from '@stylistic/eslint-plugin'

import { ERROR, OFF } from '../../../constants.ts'
import type { FixedLinterConfig } from '../../../types.ts'


const LINE_ALIGNED = 'line-aligned'
const PARENS_NEW_LINE = 'parens-new-line'

export const stylisticJsxLayoutConfig: FixedLinterConfig = {
  plugins: {
    '@stylistic': stylisticPlugin,
  },

  rules: {
    '@stylistic/jsx-child-element-spacing': [ERROR],
    '@stylistic/jsx-closing-bracket-location': [ERROR, {
      // Configured value
      nonEmpty: LINE_ALIGNED,
      // Configured value
      selfClosing: LINE_ALIGNED,
    }],
    '@stylistic/jsx-closing-tag-location': [ERROR, LINE_ALIGNED],
    '@stylistic/jsx-curly-brace-presence': [ERROR, {
      // Configured value
      children: 'always',
      // Configured value
      propElementValues: 'always',
      props: 'never',
    }],
    '@stylistic/jsx-curly-newline': [ERROR, {
      // Configured value
      multiline: 'require',
      // Configured value
      singleline: 'forbid',
    }],
    '@stylistic/jsx-curly-spacing': [ERROR, {
      allowMultiline: true,
      attributes: { allowMultiline: true, when: 'never' },
      // Configured value
      children: { allowMultiline: true, when: 'never' },
      spacing: { objectLiterals: 'never' },
      when: 'never',
    }],
    '@stylistic/jsx-equals-spacing': [ERROR, 'never'],
    '@stylistic/jsx-first-prop-new-line': [ERROR, 'multiline'],
    '@stylistic/jsx-function-call-newline': [ERROR, 'multiline'],
    '@stylistic/jsx-indent-props': [ERROR, {
      ignoreTernaryOperator: false,
      // Configured value
      indentMode: 'first',
    }],
    '@stylistic/jsx-max-props-per-line': [ERROR, {
      maximum: 1,
      // Configured value
      when: 'multiline',
    }],
    // OFF as we don't enforce new line between adjacent JSX elements
    '@stylistic/jsx-newline': [OFF, {
      allowMultilines: false,
      prevent: false,
    }],
    '@stylistic/jsx-one-expression-per-line': [ERROR, {
      allow: 'none',
    }],
    '@stylistic/jsx-pascal-case': [ERROR, {
      allowAllCaps: false,
      allowLeadingUnderscore: false,
      // Configured value
      allowNamespace: true,
      ignore: [],
    }],
    '@stylistic/jsx-quotes': [ERROR, 'prefer-double'],
    '@stylistic/jsx-self-closing-comp': [ERROR, {
      component: true,
      html: true,
    }],
    '@stylistic/jsx-shorthand-boolean': [ERROR],
    '@stylistic/jsx-shorthand-fragment': [ERROR],
    '@stylistic/jsx-tag-spacing': [ERROR, {
      afterOpening: 'never',
      // Configured value
      beforeClosing: 'never',
      beforeSelfClosing: 'always',
      closingSlash: 'never',
    }],
    '@stylistic/jsx-wrap-multilines': [ERROR, {
      // Configured value
      arrow: PARENS_NEW_LINE,
      // Configured value
      assignment: PARENS_NEW_LINE,
      // Configured value
      condition: PARENS_NEW_LINE,
      // Configured value
      declaration: PARENS_NEW_LINE,
      // Configured value
      logical: PARENS_NEW_LINE,
      prop: 'ignore',
      // Configured value
      return: PARENS_NEW_LINE,
    }],
  },
}
