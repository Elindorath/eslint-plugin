import { mergeConfigs } from './configMerger.ts'
import { applyProjectNames } from './projectNames.ts'
import { applyProjectSources, getWorkingDirectorySources, isSameSources, resolveProjectSources } from './projectSources.ts'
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
  overrides?: ProjectOverride[];
  project?: ProjectSettings;
}

type ProjectGroup = Partial<Axes> & {
  files?: string[];
  layout?: boolean;
  rules?: FixedRulesRecord;
}

// A group of a monorepo reads its own package and TypeScript configuration
type ProjectOverride = ProjectGroup & {
  project?: ProjectSources;
}

/** What the configurations need to know about the project: where to read it, and what they cannot read from it. */
type ProjectSettings = ProjectSources & {

  /** The names this codebase gives its own components, hooks, functions and modules. */
  names?: ProjectNames;

  /** The environments the project runs in. */
  targets?: ProjectTargets;
}

type ResolvedGroup = {
  axes: Axes;
  hasLayout: boolean;
  sources: ResolvedSources;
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
  const { names = {}, targets = {}, ...rootSources } = project
  const root: ResolvedGroup = {
    axes: resolveAxes(DEFAULT_AXES, rootGroup),
    hasLayout: rootGroup.layout ?? false,
    sources: resolveProjectSources(getWorkingDirectorySources(), rootSources),
  }

  return [
    buildGroupConfig(rootGroup, root, targets),
    ...overrides.map((override) => {
      const resolved: ResolvedGroup = {
        axes: resolveAxes(root.axes, override),
        hasLayout: override.layout ?? root.hasLayout,
        sources: resolveProjectSources(root.sources, override.project ?? {}),
      }

      /*
       * A group that moves no axis and reads the same sources is already covered by the one it
       * belongs to, so it carries what it adds and nothing else
       */
      return isSameGroup(root, resolved)
        ? buildOwnConfig(override)
        : buildGroupConfig(override, resolved, targets)
    }),
  ].map((config) => {
    return applyProjectNames(config, names)
  })
}

// The sources and targets are applied before the group's own rules, which keep the last word
function buildGroupConfig(group: ProjectGroup, { axes, hasLayout, sources }: ResolvedGroup, targets: ProjectTargets): FixedLinterConfig {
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
  return left.hasLayout === right.hasLayout && isSameAxes(left.axes, right.axes) && isSameSources(left.sources, right.sources)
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

export type { ProjectDeclaration, ProjectGroup, ProjectOverride, ProjectSettings }
