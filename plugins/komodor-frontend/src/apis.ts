import { createApiRef } from '@backstage/core-plugin-api';
import { DiscoveryApi, FetchApi } from '@backstage/core-plugin-api';
import { Dictionary } from './types.ts';

export interface KomodorApi {
  getServices: (clusterName: string, namespaces: string[]) => Promise<any>;
  getHealthRisks: (
    entity: Dictionary | undefined,
    cluster: string,
  ) => Promise<any>;
}

export const komodorApiRef = createApiRef<KomodorApi>({
  id: 'plugin.komodor.service',
});

export class KomodorApiClient implements KomodorApi {
  discoveryApi: DiscoveryApi;
  fetchApi: FetchApi;

  constructor({
    discoveryApi,
    fetchApi,
  }: {
    discoveryApi: DiscoveryApi;
    fetchApi: FetchApi;
  }) {
    this.discoveryApi = discoveryApi;
    this.fetchApi = fetchApi;
  }
  private async fetch<T = any>(input: string, init?: RequestInit): Promise<T> {
    // As configured previously for the backend proxy
    const proxyUri = `${await this.discoveryApi.getBaseUrl('proxy')}/komodor`;

    const resp = await this.fetchApi.fetch(`${proxyUri}${input}`, init);
    if (!resp.ok) throw new Error(JSON.stringify(resp));
    return await resp.json();
  }

  private static toSearchParams(obj: Dictionary): URLSearchParams {
    const params = new URLSearchParams();

    // eslint-disable-next-line guard-for-in
    for (const key in obj) {
      const value = obj[key];
      if (Array.isArray(value)) {
        value.forEach(val => params.append(key, val));
      } else if (value !== undefined) {
        params.append(key, value);
      }
    }

    return params;
  }

  async getServices(clusterName: string, namespace: string[]): Promise<any> {
    return this.fetch(`/services/search`, {
      method: 'POST',
      body: JSON.stringify({
        scope: {
          cluster: clusterName,
          namespaces: namespace,
        },
        kind: ['Deployment'],
      }),
    });
  }

  async getHealthRisks(
    entity: Dictionary | undefined,
    cluster: string,
  ): Promise<any> {
    if (!entity) {
      throw new Error('Entity is undefined');
    }

    const komodorUids = await this.extractKomodorUIDFromEntity(entity, cluster);
    const queryParams = {
      pageSize: 100,
      offset: 0,
      impactGroupType: ['static', 'dynamic', 'realtime'],
      status: ['open', 'confirmed'],
      komodorUid: komodorUids,
    };

    const uri = KomodorApiClient.toSearchParams(queryParams).toString();
    return this.fetch(`/health/risks?${uri}`, {
      method: 'GET',
    });
  }

  async extractKomodorUIDFromEntity(
    entity: Dictionary,
    cluster: string,
  ): Promise<string[]> {
    const komodorUids: string[] = [];
    const kindMap: Dictionary = {
      deployments: 'Deployment',
      daemonsets: 'DaemonSet',
      statefulsets: 'StatefulSet',
    };
    entity.resources.forEach((resourceGroup: Dictionary) => {
      const { type, resources } = resourceGroup;
      if (kindMap[type] && resources.length > 0) {
        resources.forEach((resource: Dictionary) => {
          komodorUids.push(
            `${kindMap[type]}|${cluster}|${resource.metadata.namespace}|${resource.metadata.name}`,
          );
        });
      }
    });
    return komodorUids;
  }
}
