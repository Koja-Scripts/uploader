export interface ReUploadResponse {
  asset_id: number
  version_id: number
  errors?: unknown
}

export interface UploadPart {
  part_number: number
  url: string
  byte_range_start: number
  byte_range_end: number
}

export interface UploadSessionResponse {
  parts: UploadPart[]
}

export interface UploadedPart {
  part_number: number
  etag: string
}

export interface Asset {
  id: number
  name: string
}

export interface AssetVersion {
  id: number
  version: string
  state: string
  created_at: string
  changelog: string
  is_release_candidate: boolean
}

export interface AssetDetail {
  id: number
  name: string
  state: string
  versions: AssetVersion[]
}

export interface SearchResponse {
  items: Asset[]
}

export interface SSOResponseBody {
  url: string
}

export enum Urls {
  API = 'https://portal-api.cfx.re/v1/',
  SSO = 'auth/discourse?return=',
  SSO_CALLBACK = 'auth/discourse',
  ME = 'me',
  REUPLOAD = 'assets/{id}/re-upload',
  UPLOAD = 'assets/{id}/versions/{version_id}/upload',
  FINALIZE_UPLOAD = 'assets/{id}/versions/{version_id}/upload/finalize',
  ASSET_DETAIL = 'assets/{id}',
  DELETE_VERSION = 'assets/{id}/versions/{version_id}'
}

export interface AssetConfig {
  asset_id?: string
  asset_name?: string
  escrow_ignore?: string[]
  branch?: string
}

export interface ReleaseEvent {
  tag_name?: string
  body?: string
  prerelease?: boolean
  published_at?: string
  author?: { login?: string }
}

export interface HexelConfig {
  product: string
  category?: string
  author: string
  /** Resource folder inside the zip (default: the repository name). */
  resource?: string
  /** Prebuilt zip to publish instead of building the open-source pack. */
  zip?: string
}

export interface VersionMeta {
  version: string
  changelog: string
  releaseCandidate: boolean
}

export interface BuildOptions {
  version: string
  createEscrowed: boolean
  createOpenSource: boolean
  createHq: boolean
  createLq: boolean
  escrowedConfig?: AssetConfig
  openSourceConfig?: AssetConfig
  hqConfig?: AssetConfig
  lqConfig?: AssetConfig
}

export interface ZipPaths {
  escrowed?: string
  openSource?: string
  hq?: string
  lq?: string
}
