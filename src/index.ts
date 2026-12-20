import { configs } from './configs.ts'
import { defineProject } from './defineProject.ts'
import { environments } from './environments.ts'
import { languages } from './languages.ts'
import { meta } from './meta.ts'
import { processors } from './processors.ts'
import { rules } from './rules.ts'
import * as utilities from './utilities.ts'


const elindorathPlugin = {
  meta,

  /* ----- Keeping meta on top ----- */
  configs,
  defineProject,
  environments,
  languages,
  processors,
  rules,
  utilities,
}

export default elindorathPlugin
