import {
  HoppGQLRequest,
  GQL_REQ_SCHEMA_VERSION,
  generateUniqueRefId,
  getDefaultRequestName,
} from "@hoppscotch/data"

// Pre-formatted equivalent of parsing + printing the default query. Avoids
// pulling the graphql parser into the initial bundle.
const DEFAULT_QUERY = `query Request {
  method
  url
  headers {
    key
    value
  }
}`

export const getDefaultGQLRequest = (): HoppGQLRequest => ({
  v: GQL_REQ_SCHEMA_VERSION,
  name: getDefaultRequestName(),
  url: "https://echo.hoppscotch.io/graphql",
  headers: [],
  variables: `{
  "id": "1"
}`,
  query: DEFAULT_QUERY,
  auth: {
    authType: "inherit",
    authActive: true,
  },
  _ref_id: generateUniqueRefId("req"),
  description: null,
  responses: {},
  preRequestScript: "",
  testScript: "",
})
