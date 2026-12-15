// Local-only runtime stubs. These modules replace online backend / team /
// mock-server / docs dependencies in the local-only build. Typechecking still
// sees the real implementations; only the bundled runtime is swapped.
import * as E from "fp-ts/Either"
import { Service } from "dioc"
import { ref } from "vue"
import { of, BehaviorSubject } from "rxjs"

const localOnlyError = { type: "gql_error" as const, error: "local_only" }
const left = () => E.left(localOnlyError)
const leftTask = () => () => Promise.resolve(E.left(localOnlyError))
const doc = () => ({ kind: "Document", definitions: [] }) as any
const enumProxy = () => new Proxy({}, { get: (_, p) => String(p) }) as any
const noop = () => undefined

export const GQLError = undefined as any
export const client = ref<any>(undefined)
export const gqlClientError$ = new BehaviorSubject<any>(null)
export const parseGQLErrorString = (err: unknown) => String(err)
export const runGQLQuery = async () => left()
export const runGQLSubscription = () => [of(left()), { unsubscribe: noop }] as const
export const runAuthOnlyGQLSubscription = () => [of(left()), { unsubscribe: noop }] as const
export const runMutation = () => leftTask()
export const initBackendGQLClient = noop
export const isExpectedTeamError = () => false

export const CollectionDataProps = undefined as any
export const getTeamCollectionJSON = async () => left()
export const getTeamCollectionObject = async () => left()
export const getCompleteCollectionTree = async () => left()
export const getSingleTeamCollectionJSON = async () => left()
export const teamCollToHoppRESTColl = (coll?: any) => ({
  ...(coll ?? {}),
  id: coll?.id,
  name: coll?.title ?? coll?.name ?? "",
  folders: [],
  requests: [],
  auth: { authType: "inherit", authActive: true },
  headers: [],
  variables: [],
  description: null,
  preRequestScript: "",
  testScript: "",
  _ref_id: coll?.id ?? "local",
})

export const Email = undefined as any
export const EmailCodec = undefined as any
export const TeamName = undefined as any
export const TeamNameCodec = undefined as any

export const TeamCollection = undefined as any
export const TeamRequest = undefined as any
export const TeamEnvironment = undefined as any
export const getSingleCollection = async () => left()
export const getSingleRequest = async () => left()
export const getCollectionChildCollections = async () => left()
export const getCollectionChildRequests = async () => left()
export const normalizeTeamRequestBody = (raw: string) => {
  try { return JSON.parse(raw) } catch { return { name: "", endpoint: "", method: "GET" } }
}

export const PublishedDocREST = undefined as any
export const PublishedDocsVersion = undefined as any
export const collectionFolderToHoppCollection = (x?: any) => x
export const getPublishedDocBySlugREST = async () => left()
export const PublishedDocQuery = doc()
export const PublishedDocs = undefined as any

export const CURRENT_VERSION_TAG = "CURRENT"
export const isLiveVersion = (d: { autoSync: boolean }) => d.autoSync
export const TEAMS_BACKEND_PAGE_SIZE = 10

export const sync: any = {
  settings: { initSettingsSync: noop },
  collections: {
    initCollectionsSync: noop,
    importToPersonalWorkspace: undefined,
    loadUserCollections: undefined,
  },
  environments: { initEnvironmentsSync: noop },
  history: {
    initHistorySync: noop,
    requestHistoryStore: {
      isHistoryStoreEnabled: ref(true),
      isFetchingHistoryStoreStatus: ref(false),
      hasErrorFetchingHistoryStoreStatus: ref(false),
    },
  },
}

export const useMockServer = () => ({})
export const showCreateMockServerModal$ = new BehaviorSubject<any>({ show: false })
export const mockServers$ = new BehaviorSubject<any[]>([])
export const loading$ = new BehaviorSubject<boolean>(false)
export const loadMockServers = async () => {}
export const setMockServers = noop
export const addMockServer = noop
export const updateMockServer = noop
export const deleteMockServer = noop

export const createMockServer = leftTask
export const updateMockServerMutation = leftTask
export const createPublishedDoc = leftTask
export const updatePublishedDoc = leftTask
export const deletePublishedDoc = leftTask
export const createTeamInvitation = leftTask
export const revokeTeamInvitation = leftTask
export const acceptTeamInvitation = leftTask
export const createShortcode = leftTask
export const deleteShortcode = leftTask
export const updateEmbedProperties = leftTask
export const createTeam = leftTask
export const deleteTeam = leftTask
export const leaveTeam = leftTask
export const removeTeamMember = leftTask
export const renameTeam = leftTask
export const updateTeamAccessRole = leftTask
export const createChildCollection = leftTask
export const createNewRootCollection = leftTask
export const deleteCollection = leftTask
export const duplicateTeamCollection = leftTask
export const importJSONToTeam = leftTask
export const moveRESTTeamCollection = leftTask
export const renameCollection = leftTask
export const sortTeamCollections = leftTask
export const updateOrderRESTTeamCollection = leftTask
export const updateTeamCollection = leftTask
export const createDuplicateEnvironment = leftTask
export const createTeamEnvironment = leftTask
export const deleteTeamEnvironment = leftTask
export const updateTeamEnvironment = leftTask
export const createRequestInCollection = leftTask
export const deleteTeamRequest = leftTask
export const moveRESTTeamRequest = leftTask
export const updateOrderRESTTeamRequest = leftTask
export const updateTeamRequest = leftTask
export const deleteUser = leftTask
export const getMockServer = async () => left()
export const getMyMockServers = async () => left()
export const getTeamMockServers = async () => left()
export const getMockServerLogs = async () => left()
export const deleteMockServerLog = async () => left()
export const getPublishedDocByID = async () => left()
export const getUserPublishedDocs = async () => left()
export const getTeamPublishedDocs = async () => left()
export const getErrorMessage = (e: unknown) => String(e)

export class TeamEnvironmentAdapter {
  error$ = new BehaviorSubject<any>(null)
  loading$ = new BehaviorSubject<boolean>(false)
  teamEnvironmentList$ = new BehaviorSubject<any[]>([])
  teamList$ = new BehaviorSubject<any>(null)
  isInitialized = false
  constructor(_teamID?: string) {}
  unsubscribeSubscriptions() {}
  changeTeamID(_id?: string) {}
  initialize() {}
  dispose() {}
  async fetchList() {}
}

export class TeamListAdapter extends TeamEnvironmentAdapter {}

export class TeamSearchService extends Service {
  static readonly ID = "TeamSearchService"
  teamsSearchResultsLoading = ref(false)
  teamsSearchResults = ref<any[]>([])
  teamsSearchResultsFormattedForSpotlight = ref<any[]>([])
  expandingCollections = ref<string[]>([])
  expandedCollections = ref<string[]>([])
  searchResultsCollections: any = {}
  searchResultsRequests: any = {}
  endpoint = ""
  searchTeams = async () => {}
  expandCollection = async () => {}
  cascadeParentCollectionForPropertiesForSearchResults = () => undefined
}

export class TeamCollectionsService extends Service {
  static readonly ID = "TEAM_COLLECTIONS_SERVICE"
  collections = ref<any[]>([])
  loadingCollections = ref<string[]>([])
  pendingTeamCollectionPath = ref<string | null>(null)
  onServiceInit() {}
  changeTeamID(_id?: string) {}
  clearCollections() {}
  expandCollection = async (_id: string, _force?: boolean) => {}
  cascadeParentCollectionForProperties = (_id?: string) => undefined
  cascadeParentCollectionForPropertiesAsync = async (_id?: string) => undefined
  findCollectionByID = (_id: string) => null
}

export class DocumentationService extends Service {
  static readonly ID = "DOCUMENTATION_SERVICE"
  onServiceInit() {}
  getPublishedDocStatus = (_id: string) => false
  fetchTeamPublishedDocs = async (_id: string) => {}
  fetchUserPublishedDocs = async () => {}
}

export default TeamEnvironmentAdapter

export const AcceptTeamInvitationDocument = doc()
export const ClearGlobalEnvironmentsDocument = doc()
export const CreateChildCollectionDocument = doc()
export const CreateDuplicateEnvironmentDocument = doc()
export const CreateGqlChildUserCollectionDocument = doc()
export const CreateGqlRootUserCollectionDocument = doc()
export const CreateGqlUserRequestDocument = doc()
export const CreateMockServerDocument = doc()
export const CreateNewRootCollectionDocument = doc()
export const CreatePublishedDocDocument = doc()
export const CreateRestChildUserCollectionDocument = doc()
export const CreateRestRootUserCollectionDocument = doc()
export const CreateRestUserRequestDocument = doc()
export const CreateRequestInCollectionDocument = doc()
export const CreateShortcodeDocument = doc()
export const CreateTeamDocument = doc()
export const CreateTeamEnvironmentDocument = doc()
export const CreateTeamInvitationDocument = doc()
export const CreateUserEnvironmentDocument = doc()
export const CreateUserGlobalEnvironmentDocument = doc()
export const CreateUserHistoryDocument = doc()
export const CreateUserSettingsDocument = doc()
export const DeleteAllUserHistoryDocument = doc()
export const DeleteCollectionDocument = doc()
export const DeleteMockServerDocument = doc()
export const DeleteMockServerLogDocument = doc()
export const DeletePublishedDocDocument = doc()
export const DeleteRequestDocument = doc()
export const DeleteShortcodeDocument = doc()
export const DeleteTeamDocument = doc()
export const DeleteTeamEnvironmentDocument = doc()
export const DeleteUserDocument = doc()
export const DeleteUserCollectionDocument = doc()
export const DeleteUserEnvironmentDocument = doc()
export const DeleteUserRequestDocument = doc()
export const DuplicateTeamCollectionDocument = doc()
export const DuplicateUserCollectionDocument = doc()
export const ImportFromJsonDocument = doc()
export const ImportUserCollectionsFromJsonDocument = doc()
export const LeaveTeamDocument = doc()
export const MoveRestTeamCollectionDocument = doc()
export const MoveRestTeamRequestDocument = doc()
export const MoveUserCollectionDocument = doc()
export const MoveUserRequestDocument = doc()
export const RemoveRequestFromHistoryDocument = doc()
export const RemoveTeamMemberDocument = doc()
export const RenameCollectionDocument = doc()
export const RenameTeamDocument = doc()
export const RenameUserCollectionDocument = doc()
export const RevokeTeamInvitationDocument = doc()
export const SortTeamCollectionsDocument = doc()
export const SortUserCollectionsDocument = doc()
export const ToggleHistoryStarStatusDocument = doc()
export const UpdateCollectionOrderDocument = doc()
export const UpdateEmbedPropertiesDocument = doc()
export const UpdateGqlUserRequestDocument = doc()
export const UpdateLookUpRequestOrderDocument = doc()
export const UpdateMockServerDocument = doc()
export const UpdatePublishedDocDocument = doc()
export const UpdateRestUserRequestDocument = doc()
export const UpdateRequestDocument = doc()
export const UpdateTeamCollectionDocument = doc()
export const UpdateTeamEnvironmentDocument = doc()
export const UpdateTeamAccessRoleDocument = doc()
export const UpdateUserCollectionDocument = doc()
export const UpdateUserCollectionOrderDocument = doc()
export const UpdateUserDisplayNameDocument = doc()
export const UpdateUserEnvironmentDocument = doc()
export const UpdateUserSettingsDocument = doc()
export const ExportAsJsonDocument = doc()
export const ExportCollectionToJsonDocument = doc()
export const ExportUserCollectionsToJsonDocument = doc()
export const GetCollectionChildrenDocument = doc()
export const GetCollectionChildrenIDsDocument = doc()
export const GetCollectionRequestsDocument = doc()
export const GetCollectionTitleAndDataDocument = doc()
export const GetGqlRootUserCollectionsDocument = doc()
export const GetGlobalEnvironmentsDocument = doc()
export const GetInviteDetailsDocument = doc()
export const GetMockServerDocument = doc()
export const GetMockServerLogsDocument = doc()
export const GetMyMockServersDocument = doc()
export const GetUserShortcodesDocument = doc()
export const GetMyTeamsDocument = doc()
export const GetRestUserHistoryDocument = doc()
export const GetSmtpStatusDocument = doc()
export const GetSingleCollectionDocument = doc()
export const GetSingleRequestDocument = doc()
export const GetTeamDocument = doc()
export const GetTeamEnvironmentsDocument = doc()
export const GetTeamMembersDocument = doc()
export const GetTeamMockServersDocument = doc()
export const GetUserEnvironmentsDocument = doc()
export const GetUserInfoDocument = doc()
export const GetUserRootCollectionsDocument = doc()
export const GetUserSettingsDocument = doc()
export const MeDocument = doc()
export const PublishedDocDocument = doc()
export const ResolveShortcodeDocument = doc()
export const RootCollectionsOfTeamDocument = doc()
export const TeamPublishedDocsListDocument = doc()
export const UserPublishedDocsListDocument = doc()
export const GetPendingInvitesDocument = doc()
export const ShortcodeCreatedDocument = doc()
export const ShortcodeDeletedDocument = doc()
export const ShortcodeUpdatedDocument = doc()
export const TeamChildCollectionSortedDocument = doc()
export const TeamCollectionAddedDocument = doc()
export const TeamCollectionMovedDocument = doc()
export const TeamCollectionOrderUpdatedDocument = doc()
export const TeamCollectionRemovedDocument = doc()
export const TeamCollectionUpdatedDocument = doc()
export const TeamEnvironmentCreatedDocument = doc()
export const TeamEnvironmentDeletedDocument = doc()
export const TeamEnvironmentUpdatedDocument = doc()
export const TeamInvitationAddedDocument = doc()
export const TeamInvitationRemovedDocument = doc()
export const TeamMemberAddedDocument = doc()
export const TeamMemberRemovedDocument = doc()
export const TeamMemberUpdatedDocument = doc()
export const TeamRequestAddedDocument = doc()
export const TeamRequestDeletedDocument = doc()
export const TeamRequestMovedDocument = doc()
export const TeamRequestOrderUpdatedDocument = doc()
export const TeamRequestUpdatedDocument = doc()
export const TeamRootCollectionsSortedDocument = doc()
export const UserChildCollectionSortedDocument = doc()
export const UserCollectionCreatedDocument = doc()
export const UserCollectionMovedDocument = doc()
export const UserCollectionOrderUpdatedDocument = doc()
export const UserCollectionRemovedDocument = doc()
export const UserCollectionUpdatedDocument = doc()
export const UserEnvironmentCreatedDocument = doc()
export const UserEnvironmentDeletedDocument = doc()
export const UserEnvironmentUpdatedDocument = doc()
export const UserHistoryAllDeletedDocument = doc()
export const UserHistoryCreatedDocument = doc()
export const UserHistoryDeletedDocument = doc()
export const UserHistoryDeletedManyDocument = doc()
export const UserHistoryUpdatedDocument = doc()
export const UserRequestCreatedDocument = doc()
export const UserRequestDeletedDocument = doc()
export const UserRequestMovedDocument = doc()
export const UserRequestUpdatedDocument = doc()
export const UserRootCollectionsSortedDocument = doc()
export const UserSettingsUpdatedDocument = doc()
export const UserCollectionDuplicatedDocument = doc()
export const AuthProvider = enumProxy()
export const InfraConfigEnum = enumProxy()
export const ReqType = enumProxy()
export const ServiceStatus = enumProxy()
export const SessionType = enumProxy()
export const SortOptions = enumProxy()
export const TeamAccessRole = enumProxy()
export const WorkspaceType = enumProxy()
