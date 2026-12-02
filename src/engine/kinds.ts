import type { LintKind, SourceDialect } from "./types.ts"

export interface PathClassification {
  readonly kind: LintKind
  readonly sourceDialect: SourceDialect
  readonly skipped?: true
}

const PROSE: PathClassification = { kind: "prose-file", sourceDialect: "general" }
const DATA_OR_STYLE_NOT_PROSE: PathClassification = { ...PROSE, skipped: true }
const HTML: PathClassification = { kind: "html", sourceDialect: "general" }

const slash = (sourceDialect: SourceDialect): PathClassification => ({
  kind: "slash-source",
  sourceDialect,
})
const hash = (sourceDialect: SourceDialect): PathClassification => ({
  kind: "hash-source",
  sourceDialect,
})

const BY_EXTENSION: Readonly<Record<string, PathClassification>> = {
  ts: slash("javascript"),
  tsx: slash("javascript"),
  js: slash("javascript"),
  jsx: slash("javascript"),
  mjs: slash("javascript"),
  cjs: slash("javascript"),
  rs: slash("nested-slash"),
  swift: slash("nested-slash"),
  kt: slash("nested-slash"),
  scala: slash("nested-slash"),
  go: slash("general"),
  java: slash("general"),
  c: slash("general"),
  h: slash("general"),
  cpp: slash("general"),
  hpp: slash("general"),
  cc: slash("general"),
  cs: slash("general"),
  sh: hash("shell"),
  bash: hash("shell"),
  zsh: hash("shell"),
  yaml: hash("yaml"),
  yml: hash("yaml"),
  rb: hash("ruby"),
  pl: hash("perl"),
  py: hash("general"),
  toml: hash("general"),
  html: HTML,
  htm: HTML,
  svelte: HTML,
  vue: HTML,
  css: DATA_OR_STYLE_NOT_PROSE,
  scss: DATA_OR_STYLE_NOT_PROSE,
  less: DATA_OR_STYLE_NOT_PROSE,
  json: DATA_OR_STYLE_NOT_PROSE,
  jsonc: DATA_OR_STYLE_NOT_PROSE,
  svg: DATA_OR_STYLE_NOT_PROSE,
  xml: DATA_OR_STYLE_NOT_PROSE,
  typ: DATA_OR_STYLE_NOT_PROSE,
  csv: DATA_OR_STYLE_NOT_PROSE,
  tsv: DATA_OR_STYLE_NOT_PROSE,
  lock: DATA_OR_STYLE_NOT_PROSE,
}

export const classifyPath = (path: string): PathClassification => {
  const dot = path.lastIndexOf(".")
  if (dot <= Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"))) return PROSE
  const extension = path.slice(dot + 1).toLowerCase()
  if (!Object.hasOwn(BY_EXTENSION, extension)) return PROSE
  return BY_EXTENSION[extension] ?? PROSE
}
