import { isDefaultRequestName } from "@hoppscotch/data"

const normalizePath = (rawPath: string): string | null => {
  const segments = rawPath.split("/").filter((segment) => segment.length > 0)
  if (segments.length === 0) return null
  return `/${segments.join("/")}`
}

/**
 * Extracts a request title from the path portion of a URL.
 * Returns `null` when the URL has no path (e.g. `https://example.com/`).
 */
export const getRequestPathTitle = (url: string): string | null => {
  const trimmed = url.trim()
  if (!trimmed) return null

  const withoutQueryOrHash = trimmed.replace(/[?#].*$/, "")
  if (!withoutQueryOrHash) return null

  if (withoutQueryOrHash.startsWith("/")) {
    return normalizePath(withoutQueryOrHash)
  }

  const envHostMatch = withoutQueryOrHash.match(
    /^(?:[a-zA-Z][a-zA-Z0-9+.-]*:\/\/)?(?:<<[^>]+>>|\{\{[^}]+\}\})(\/.*)?$/
  )
  if (envHostMatch) {
    return normalizePath(envHostMatch[1] ?? "")
  }

  try {
    const urlWithScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(
      withoutQueryOrHash
    )
      ? withoutQueryOrHash
      : `http://${withoutQueryOrHash}`
    return normalizePath(new URL(urlWithScheme).pathname)
  } catch {
    return null
  }
}

/**
 * Returns the new request title when the current title is auto-generated —
 * either the default timestamp format or the previous URL's path — and the
 * next URL has a path. Otherwise returns `null` so user-chosen titles are
 * preserved.
 */
export const getUpdatedRequestTitle = ({
  currentTitle,
  previousUrl,
  nextUrl,
}: {
  currentTitle: string
  previousUrl?: string
  nextUrl: string
}): string | null => {
  const nextPathTitle = getRequestPathTitle(nextUrl)
  if (!nextPathTitle) return null

  const trimmedTitle = currentTitle.trim()
  const previousPathTitle = previousUrl
    ? getRequestPathTitle(previousUrl)
    : null

  const isDefaultTitle = isDefaultRequestName(trimmedTitle)
  const isPreviousPathTitle =
    previousPathTitle !== null && trimmedTitle === previousPathTitle

  if (!isDefaultTitle && !isPreviousPathTitle) return null

  return nextPathTitle
}
