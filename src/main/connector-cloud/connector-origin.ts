import { cleanCloudServiceOrigin } from '#shared/network/cloud-service-url'

// The connector's canonical host. connector.onkhang99kl.github.io/orca still serves the same service, so released
// desktops that default to it keep working.
export const DEFAULT_CONNECTOR_ORIGIN = 'https://connector.khang99kl.github.io/orca'

export function resolveConnectorOrigin(env: NodeJS.ProcessEnv, packaged: boolean): string {
  return cleanCloudServiceOrigin(env.ORCA_CONNECTOR_URL, !packaged) ?? DEFAULT_CONNECTOR_ORIGIN
}
