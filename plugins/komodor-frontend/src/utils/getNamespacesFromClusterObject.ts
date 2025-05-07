import { ClusterObjects } from '@backstage/plugin-kubernetes-common';

export const getNamespacesFromClusterObject = (
  item: ClusterObjects,
): string[] => {
  const nsSet = new Set<string>();

  for (const resources of item.resources ?? []) {
    for (const resource of resources.resources ?? []) {
      const namespace = resource?.metadata?.namespace;
      if (namespace) {
        nsSet.add(namespace);
      }
    }
  }
  return Array.from(nsSet);
};
