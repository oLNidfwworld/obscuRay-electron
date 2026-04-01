import type { Profile } from "./api/profile/types"
import type { BaseResponse, BaseTransportWithRefreshChannel, TransportResponse } from "./api/types"

export {}

declare global {
  interface Window {
    versions: {
      node: () => string
      chrome: () => string
      electron: () => string
      ping: () => Promise<any>
    },
    controls: {
      minimize: () => void
      maximize: () => void
      close: () => void,
    },
    profiles: BaseTransportWithRefreshChannel<Profile[]>
  }
}