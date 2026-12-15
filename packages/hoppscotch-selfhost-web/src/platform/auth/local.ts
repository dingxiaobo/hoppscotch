import * as E from "fp-ts/Either"
import { BehaviorSubject, Subject } from "rxjs"

import {
  AuthEvent,
  AuthPlatformDef,
  HoppUser,
} from "@hoppscotch/common/platform/auth"
import { getService } from "@hoppscotch/common/modules/dioc"
import { PersistenceService } from "@hoppscotch/common/services/persistence"

/**
 * Local-only auth adapter.
 *
 * This build has no Hoppscotch account / cloud workspace integration. The app
 * always runs as a logged-out local workspace: no auth requests are made on
 * startup and no login flows are reachable from the UI.
 */
const currentUser$ = new BehaviorSubject<HoppUser | null>(null)
const probableUser$ = new BehaviorSubject<HoppUser | null>(null)
const authEvents$ = new Subject<AuthEvent>()

const persistenceService = getService(PersistenceService)

export const def: AuthPlatformDef = {
  getCurrentUserStream: () => currentUser$,
  getAuthEventsStream: () => authEvents$,
  getProbableUserStream: () => probableUser$,

  getCurrentUser: () => currentUser$.value,
  getProbableUser: () => probableUser$.value,

  getBackendHeaders() {
    return {}
  },

  willBackendHaveAuthError() {
    return false
  },

  onBackendGQLClientShouldReconnect() {
    // Backend GQL client is not initialized in local-only mode.
  },

  getDevOptsBackendIDToken() {
    return null
  },

  async performAuthInit() {
    // Clear credentials left behind by older online builds.
    await Promise.all([
      persistenceService.removeLocalConfig("login_state"),
      persistenceService.removeLocalConfig("access_token"),
      persistenceService.removeLocalConfig("refresh_token"),
      persistenceService.removeLocalConfig("deviceIdentifier"),
    ]).catch(() => {
      // Best-effort cleanup only.
    })
  },

  waitProbableLoginToConfirm() {
    return Promise.resolve()
  },

  async signInWithEmail() {
    return
  },

  isSignInWithEmailLink() {
    return false
  },

  async signInWithEmailLink() {
    return
  },

  async processMagicLink() {
    return
  },

  async verifyEmailAddress() {
    return
  },

  async signInUserWithGoogle() {
    return
  },

  async signInUserWithGithub() {
    return undefined
  },

  async signInUserWithMicrosoft() {
    return
  },

  async signOutUser() {
    currentUser$.next(null)
    probableUser$.next(null)
    authEvents$.next({ event: "logout" })
  },

  async setEmailAddress() {
    return { type: "no-user-logged-in" }
  },

  async setDisplayName() {
    return E.left({ type: "gql_error", error: "NO_USER_LOGGED_IN" })
  },

  async getAllowedAuthProviders() {
    return E.right([])
  },

  async verifyAuthTokens() {
    return false
  },

  async refreshAuthToken() {
    return false
  },
}
