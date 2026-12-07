import { mergeConfigs } from './configMerger.ts'
import { applyProjectNames } from './projectNames.ts'
import { applyProjectSources, resolveProjectSources } from './projectSources.ts'
import { applyProjectTargets } from './projectTargets.ts'
import { selectConfigs } from './registry.ts'

import type { ProjectNames } from './projectNames.ts'
import type { ProjectSources, ResolvedSources } from './projectSources.ts'
import type { ProjectTargets } from './projectTargets.ts'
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

type ProjectReading = {
  sources: ResolvedSources;
  targets: ProjectTargets;
}

/**
 * What the configurations need to know about the project: where to read it, and what they cannot
 * read from it. It applies to every group of the declaration.
 */
type ProjectSettings = ProjectSources & {

  /** The names this codebase gives its own components, hooks, functions and modules. */
  names?: ProjectNames;

  /** The environments the project runs in. */
  targets?: ProjectTargets;
}

type ResolvedGroup = {
  axes: Axes;
  hasLayout: boolean;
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
  const { names = {}, targets = {}, ...sources } = project
  const reading: ProjectReading = { sources: resolveProjectSources(sources), targets }
  const root: ResolvedGroup = {
    axes: resolveAxes(DEFAULT_AXES, rootGroup),
    hasLayout: rootGroup.layout ?? false,
  }

  return [
    buildGroupConfig(rootGroup, root, reading),
    ...overrides.map((override) => {
      const resolved: ResolvedGroup = {
        axes: resolveAxes(root.axes, override),
        hasLayout: override.layout ?? root.hasLayout,
      }

      // A group that moves no axis is already covered by the declaration, so it carries what it adds and nothing else
      return isSameGroup(root, resolved)
        ? buildOwnConfig(override)
        : buildGroupConfig(withDeclarationRules(override, rootGroup), resolved, reading)
    }),
  ].map((config) => {
    return applyProjectNames(config, names)
  })
}

// The sources and targets are applied before the group's own rules, which keep the last word
function buildGroupConfig(group: ProjectGroup, { axes, hasLayout }: ResolvedGroup, { sources, targets }: ProjectReading): FixedLinterConfig {
  const axesConfig = mergeConfigs(...selectConfigs(axes, hasLayout))

  return mergeConfigs(applyProjectTargets(applyProjectSources(axesConfig, sources), targets), buildOwnConfig(group))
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

function isSameGroup(left: ResolvedGroup, right: ResolvedGroup) {
  return left.hasLayout === right.hasLayout && isSameAxes(left.axes, right.axes)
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

// A full configuration sets every rule again after the declaration, so it carries the declaration's rules under its own
function withDeclarationRules(group: ProjectGroup, declaration: ProjectGroup): ProjectGroup {
  return (declaration.rules === undefined) ? group : { ...group, rules: { ...declaration.rules, ...group.rules } }
}

export type { ProjectDeclaration, ProjectGroup, ProjectSettings }
