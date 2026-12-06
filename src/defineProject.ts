import { mergeConfigs } from './configMerger.ts'
import { applyProjectNames } from './projectNames.ts'
import { selectConfigs } from './registry.ts'

import type { ProjectNames } from './projectNames.ts'
import type { Axes } from './registry.ts'
import type { FixedLinterConfig, FixedRulesRecord } from './types.ts'


/**
 * A group of files and the axes they sit on. An override names the axes it changes and inherits the
 * rest from the declaration it belongs to, so `library: []` is how a group opts out of every library.
 */
type ProjectDeclaration = ProjectGroup & {
  overrides?: ProjectGroup[];
  project?: ProjectSettings;
}

type ProjectGroup = Partial<Axes> & {
  files?: string[];
  layout?: boolean;
  rules?: FixedRulesRecord;
}

/** What the configurations need to know about the project and cannot read from it. */
type ProjectSettings = {

  /** The names this codebase gives its own components, hooks, functions and modules. */
  names?: ProjectNames;
}

const DEFAULT_AXES: Axes = {
  environment: [],
  fileType: 'source',
  language: 'javascript',
  library: [],
  sourceType: 'module',
  syntax: [],
}

/** Turns a file architecture into the configurations the declared axes call for. */
export function defineProject(declaration: ProjectDeclaration): FixedLinterConfig[] {
  const { overrides = [], project = {}, ...rootGroup } = declaration
  const rootAxes = resolveAxes(DEFAULT_AXES, rootGroup)

  return [
    buildGroupConfig(rootGroup, rootAxes, rootGroup.layout ?? false),
    ...overrides.map((override) => {
      const overrideAxes = resolveAxes(rootAxes, override)
      const hasRootLayout = rootGroup.layout ?? false
      const hasSameLayout = (override.layout ?? hasRootLayout) === hasRootLayout

      /*
       * A group that moves no axis is already covered by the one it belongs to, so it carries what
       * it adds and nothing else
       */
      return (hasSameLayout && isSameAxes(rootAxes, overrideAxes))
        ? buildOwnConfig(override)
        : buildGroupConfig(override, overrideAxes, override.layout ?? hasRootLayout)
    }),
  ].map((config) => {
    return applyProjectNames(config, project.names ?? {})
  })
}

function buildGroupConfig(group: ProjectGroup, axes: Axes, hasLayout: boolean): FixedLinterConfig {
  return mergeConfigs(...selectConfigs(axes, hasLayout), buildOwnConfig(group))
}

function buildOwnConfig(group: ProjectGroup): FixedLinterConfig {
  return {
    ...(group.files !== undefined && { files: group.files }),
    ...(group.rules !== undefined && { rules: group.rules }),
  }
}

function isSameAxes(left: Axes, right: Axes) {
  if (left.fileType !== right.fileType || left.language !== right.language || left.sourceType !== right.sourceType) {
    return false
  }

  return isSameValues(left.syntax, right.syntax)
    && isSameValues(left.environment, right.environment)
    && isSameValues(left.library, right.library)
}

function isSameValues<Value>(left: Value[], right: Value[]) {
  return left.length === right.length && left.every((value) => {
    return right.includes(value)
  })
}

// An axis the group leaves out keeps the value it inherits, and an empty array clears it
function resolveAxes(inherited: Axes, group: ProjectGroup): Axes {
  return {
    environment: group.environment ?? inherited.environment,
    fileType: group.fileType ?? inherited.fileType,
    language: group.language ?? inherited.language,
    library: group.library ?? inherited.library,
    sourceType: group.sourceType ?? inherited.sourceType,
    syntax: group.syntax ?? inherited.syntax,
  }
}

export type { ProjectDeclaration, ProjectGroup, ProjectSettings }
