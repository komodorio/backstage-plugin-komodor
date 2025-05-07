import { TableColumn } from '@backstage/core-components';
import { KomodorService } from '../../../types.ts';
import { Table } from '../../common/Table.tsx';

import { Drawer } from '../../common/Drawer.tsx';

const columns: TableColumn<KomodorService>[] = [
  {
    title: 'Service Name',
    width: '20%',
    // render: (row: KomodorService) => row.service,
    render: (row: KomodorService) => (
      <Drawer
        object={row}
        title={row.service}
        kind="customResource"
        renderObject={hv => hv}
      >
         {row.service}
       </Drawer>
     ),
  },
  {
    title: 'Namespace',
    width: '20%',
    render: (row: KomodorService) => row.namespace,
  },
  {
    title: 'Cluster',
    width: '20%',
    render: (row: KomodorService) => row.cluster,
  },
  {
    title: 'Status',
    width: '20%',
    render: (row: KomodorService) => row.status,
    cellStyle: (_, row: KomodorService) => {
      return {
        color: row.status === 'healthy' ? '#6CD75F' : '#DC3D5A',
      };
    },
  },
  {
    title: 'Link',
    width: '20%',
    render: (row: KomodorService) => (
      <a href={row.link.toString()} target="_blank">
        To Service
      </a>
    ),
  },
];

const transformService = (item: KomodorService): KomodorService => {
  const updated = { ...item };
  updated.link = new URL(`${updated.link}&utmSource=backstage`);
  return updated;
};
export const ServiceTable = ({ items }: { items: KomodorService[] }) => {
  const parsedItems = Array.isArray(items)
    ? items.map((item): KomodorService => transformService(item))
    : [];
  return (
    <>
      {items.length > 0 && (
        <Table items={parsedItems} columns={columns} title="Services" />
      )}
    </>
  );
};
