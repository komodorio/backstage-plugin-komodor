import {TableColumn} from "@backstage/core-components";
import {HealthRisk} from "../../../types.ts";
import {formatCamelCase} from "../../../utils";
import {Table} from "../../common/Table.tsx";

const columns: TableColumn<HealthRisk>[] = [
    {
        title: 'issue type',
        width: '10%',
        render: (row: HealthRisk) => formatCamelCase(row.checkType),
    },
    {
        title: 'cluster',
        width: '10%',
        render: (row: HealthRisk) => row.komodorUid.split('|')[1] ?? 'Unknown',
    },
    {
        title: 'namespace',
        width: '10%',
        render: (row: HealthRisk) => row.komodorUid.split('|')[2] ?? 'Unknown',
    },
    {
        title: 'kind',
        width: '10%',
        render: (row: HealthRisk) => row.komodorUid.split('|')[0] ?? 'Unknown',
    },
    {
        title: 'name',
        width: '10%',
        render: (row: HealthRisk) => row.komodorUid.split('|')[3] ?? 'Unknown',
    },
    {
        title: 'severity',
        width: '5%',
        render: (row: HealthRisk) => row.severity,
        cellStyle: (_, row: HealthRisk) => {
            return {
                color: (row.severity === "low") ? '#6CD75F' : '#DC3D5A',
            };
        }
    },
    {
        // tmp
        title: "status",
        width: '10%',
        render: (row: HealthRisk) => row.status,
    },
    {
        title: 'created at',
        width: '10%',
        render: (row: HealthRisk) => row.createdAt,
    },
    {
        title: 'last evaluated at',
        width: '10%',
        render: (row: HealthRisk) => row.lastEvaluatedAt,
    },
    {
        title: 'link',
        width: '10%',
        render: (row: HealthRisk) => (
            <a href={row.link.toString()} target="_blank">
                To Komodor
            </a>
        )
    },
];

const transformHealth = (item: HealthRisk): HealthRisk => {
    const updated = {...item}
    updated.createdAt = new Date((updated.createdAt as number) * 1000).toLocaleString();
    updated.lastEvaluatedAt = new Date((updated.lastEvaluatedAt as number) * 1000).toLocaleString();
    updated.link = new URL(`${updated.link}&utmSource=backstage`)
    return updated
}

export const HealthRisksTable = ({ items } : {items: HealthRisk[]}) => {
    const parsedItems = Array.isArray(items)
      ? items.map((item): HealthRisk => transformHealth(item))
      : [];
  return (
    <Table<HealthRisk>
      title='Komodor Health Risks'
      columns={columns}
      items={parsedItems}
    />
  );
};