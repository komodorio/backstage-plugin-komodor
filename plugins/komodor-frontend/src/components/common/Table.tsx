import { Table as CoreTable, TableColumn } from '@backstage/core-components';
import { Dictionary } from '../../types.ts';

export interface TableProps<T extends Dictionary> {
  items: T[];
  columns: TableColumn<T>[];
  title: string;
}
export const Table = <T extends Dictionary>({
  items,
  columns,
  title,
}: TableProps<T>) => {
  return (
    <>
      {items.length > 0 && (
        <CoreTable title={title} data={items} columns={columns} />
      )}
    </>
  );
};
