import { KubernetesApi } from '@backstage/plugin-kubernetes-react';
import yaml from 'js-yaml';
import { Dictionary } from '../types.ts';

export async function getKomodorCluster(
  kubernetesApi: KubernetesApi,
  backstageClusterName: string,
) : Promise<{cluster: string} | undefined> {
  try {
    const namespaceResponse = await kubernetesApi.proxy({
      clusterName: backstageClusterName,
      path: '/api/v1/namespaces',
      init: { method: 'GET' },
    });
    const allNamespaces = await namespaceResponse.json();

    for (const ns of allNamespaces.items) {
      try {
        const configMapResponse = await kubernetesApi.proxy({
          clusterName: backstageClusterName,
          path: `/api/v1/namespaces/${ns.metadata.name}/configmaps/komodor-agent-config`,
        });
        const configMap = await configMapResponse.json();
        if (configMap?.status !== 'Failure') {
          const yamlData = (configMap?.data as Dictionary)?.[
            'komodor-k8s-watcher.yaml'
          ]; // Assuming `data` contains the YAML
          if (yamlData) {
            const { clusterName } = yaml.load(yamlData) as {
              clusterName: string;
            };
            return { cluster: clusterName};
          }
        }
      } catch (e) {
        console.error('error fetching configmap:', e);
      }
    }
  } catch (e) {
    console.error('error fetching namespaces:', e);
    throw new Error('failed to load komodorCluster name');
  }

  return undefined;
}
