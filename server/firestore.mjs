import { IdentityPoolClient } from 'google-auth-library'
import { getVercelOidcToken } from '@vercel/oidc'

export const project = 'plaza-tai-70c3'
const database = 'projects/' + project + '/databases/(default)'
export const documents = database + '/documents'
const service = 'plaza-web@' + project + '.iam.gserviceaccount.com'
const endpoint = 'https://firestore.googleapis.com/v1/'
const audience = '//iam.googleapis.com/projects/82561758471/locations/global/workloadIdentityPools/plaza-site/providers/vercel-main'

// La federación de producción comprueba el equipo, el proyecto y el entorno
// antes de emitir credenciales efímeras. El navegador nunca recibe esas claves.
let authorized
async function getAccess() {
  if (!authorized) {
    authorized = new IdentityPoolClient({
      audience,
      subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
      token_url: 'https://sts.googleapis.com/v1/token',
      service_account_impersonation_url:
        'https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/' + service + ':generateAccessToken',
      service_account_impersonation: { token_lifetime_seconds: 900 },
      subject_token_supplier: { getSubjectToken: () => getVercelOidcToken() },
      scopes: ['https://www.googleapis.com/auth/datastore'],
    })
  }
  return (await authorized.getAccessToken()).token
}

export class StoreError extends Error {
  constructor(status) {
    super('Error al consultar el almacenamiento')
    this.status = status
  }
}

export function firestore(access = getAccess) {
  async function send(path, method = 'GET', body) {
    const response = await fetch(endpoint + path, {
      method,
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: 'Bearer ' + await access(), 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    if (method === 'GET' && response.status === 404) return null
    if (!response.ok) throw new StoreError(response.status)
    return response.json()
  }
  return {
    get: path => send(documents + '/' + path),
    commit: writes => send(documents + ':commit', 'POST', { writes }),
    async list(collection, namesOnly = false) {
      // Con identificadores de fecha ISO, el orden predeterminado es cronológico.
      const all = []
      const params = new URLSearchParams({ pageSize: '100' })
      if (namesOnly) params.set('mask.fieldPaths', '__name__')
      let page
      do {
        page = await send(documents + '/' + collection + '?' + params)
        all.push(...page?.documents ?? [])
        if (page?.nextPageToken) params.set('pageToken', page.nextPageToken)
      } while (page?.nextPageToken)
      return all
    },
  }
}

export const db = firestore()
