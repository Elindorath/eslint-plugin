#! /usr/bin/env node

import { builtinRules } from 'eslint/use-at-your-own-risk'

import elindorathPlugin from '../src/index.ts'


// eslint-disable-next-line @typescript-eslint/no-deprecated -- Currently the only way to get the core rules
for (const key of builtinRules.keys()) {
  console.log(key)
}

for (const key of Object.keys(elindorathPlugin.rules)) {
  if (!(/^mysticatea\/.+\//u).test(key)) {
    console.log(key)
  }
}
