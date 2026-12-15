// Lightweight counterparts of the pure string helpers from
// `@hoppscotch/js-sandbox/scripting`. Kept local and dependency-free so the
// browser entry bundle doesn't pull in the full script parser (acorn) for UI
// checks like "does this script have content?".
export const MODULE_PREFIX = "export {};\n" as const

export const stripModulePrefix = (script: string): string => {
  if (script.startsWith(MODULE_PREFIX)) {
    return script.slice(MODULE_PREFIX.length)
  }
  if (script.startsWith("export {};")) {
    return script.slice("export {};".length)
  }
  return script
}

export const stripJsonSerializedModulePrefix = (json: string): string =>
  json.replace(/(:\s*")export \{\};(?:\\n)?/g, "$1")

export const hasActualScript = (script: string | undefined | null): boolean => {
  if (!script) return false
  return stripModulePrefix(script.trim()).length > 0
}

export const filterValidScripts = (
  scripts: (string | undefined | null)[]
): string[] =>
  scripts.filter(
    (script): script is string =>
      typeof script === "string" && stripModulePrefix(script).trim().length > 0
  )
