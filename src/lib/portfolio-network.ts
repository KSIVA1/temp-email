import { loadNetwork, type NetworkResult } from 'portfolio-network/core';

let network: Promise<NetworkResult> | undefined;

export function getPortfolioNetwork(): Promise<NetworkResult> {
  network ??= loadNetwork({
    site: 'inboxfornow',
    url: process.env.NETWORK_MANIFEST_URL || 'https://portfolio-network.pages.dev/v1/manifest.json',
    disabled: import.meta.env.PUBLIC_NETWORK_PROMOS === 'off',
    now: new Date(),
  });
  return network;
}
