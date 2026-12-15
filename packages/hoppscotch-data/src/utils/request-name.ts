/**
 * Generates the default request name as `YYYYMMDDHHmmss` using the machine's
 * local timezone.
 */
export const getDefaultRequestName = (now: Date = new Date()): string => {
  const pad = (value: number, length = 2) =>
    String(value).padStart(length, "0")

  return (
    pad(now.getFullYear(), 4) +
    pad(now.getMonth() + 1) +
    pad(now.getDate()) +
    pad(now.getHours()) +
    pad(now.getMinutes()) +
    pad(now.getSeconds())
  )
}

const DEFAULT_REQUEST_NAME_PATTERN = /^\d{14}$/

/**
 * Checks whether the given name matches the default timestamp format
 * (`YYYYMMDDHHmmss`).
 */
export const isDefaultRequestName = (name: string): boolean =>
  DEFAULT_REQUEST_NAME_PATTERN.test(name.trim())
