import { useEffect, useState } from 'react';
import { useEntity } from '@backstage/plugin-catalog-react';
import {
  kubernetesApiRef,
  useKubernetesObjects,
} from '@backstage/plugin-kubernetes-react';
import { useApi } from '@backstage/core-plugin-api';
import { komodorApiRef } from '../../apis.ts';
import { Content, Page } from '@backstage/core-components';
import { HealthRisk, KomodorService } from '../../types.ts';
import { getKomodorCluster } from '../../utils';
import { HealthRisksTable } from './Tables/HealthRisksTable.tsx';
import { ServiceTable } from './Tables/ServiceTable.tsx';
import {getNamespacesFromClusterObject} from "../../utils/getNamespacesFromClusterObject.ts";

export const Container = () => {
  const { entity } = useEntity();
  const { kubernetesObjects, error, loading } = useKubernetesObjects(
    entity,
    300000,
  );
  const kubernetesApi = useApi(kubernetesApiRef);
  const apiClient = useApi(komodorApiRef);
  const [healthRisks, setHealthRisks] = useState<HealthRisk[]>([]);
  const [komodorServices, setKomodorServices] = useState<KomodorService[]>([]);
  const kubernetesID = entity.metadata?.annotations?.['backstage.io/kubernetes-id'];
  

  useEffect(() => {
    const fetchKomodorData = async () => {
      const items = kubernetesObjects?.items;
      if (!items?.length) {
        return;
      }

      const allServices: any[] = [];
      const allHealthRisks: any[] = [];

      for (const item of items) {
        try {
          const { cluster } = await getKomodorCluster(kubernetesApi, item.cluster.name) ?? {};
          if (!cluster) {
            continue;
          }
          const namespaces: string[] = getNamespacesFromClusterObject(item);
          if (!namespaces.length) continue;

          const [servicesData, healthRisksData] = await Promise.all([
            apiClient.getServices(cluster, namespaces),
            apiClient.getHealthRisks(item, cluster),
          ]);

          const filteredServices = servicesData?.data?.services?.filter(
              (svc: any) =>
                  svc?.labels?.['backstage.io/kubernetes-id'] === kubernetesID
          );

          if (filteredServices.length) {
            allServices.push(...filteredServices);
          }

          if (healthRisksData?.violations) {
            allHealthRisks.push(...healthRisksData.violations);
          }
        } catch (err) {
          // console.error(`Failed to load Komodor data for item`, item, err);
          // TODO: Find a way to log
          // Continue on other items
        }
      }

      setKomodorServices(allServices);
      setHealthRisks(allHealthRisks);
    };

    fetchKomodorData();
  }, [kubernetesApi, kubernetesObjects?.items, apiClient, kubernetesID]);

  if (loading || !healthRisks) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  return (
    <Page themeId="tool">
      <Content>
        <ServiceTable items={komodorServices} />
        <HealthRisksTable items={healthRisks} />
      </Content>
    </Page>
  );
};
