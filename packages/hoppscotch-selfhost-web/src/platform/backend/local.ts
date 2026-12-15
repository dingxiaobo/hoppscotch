import * as E from "fp-ts/Either"
import * as TE from "fp-ts/TaskEither"

import type { BackendPlatformDef } from "@hoppscotch/common/platform/backend"

const localOnlyError = {
  type: "gql_error" as const,
  error: "local_only",
}

/**
 * No-op backend adapter for the local-only build. Online workspace features
 * (teams, sharing, mock servers, published docs) are stripped from the UI; this
 * stub keeps the contract satisfied without importing the GraphQL client or any
 * generated backend documents.
 */
export const localBackend = new Proxy(
  {},
  {
    get() {
      return () => TE.left(localOnlyError)
    },
  }
) as BackendPlatformDef

export const localInviteDetails = () => ({
  loading: { value: false },
  isStale: { value: false },
  data: { value: E.left(localOnlyError) },
  refetch: () => Promise.resolve(),
})
