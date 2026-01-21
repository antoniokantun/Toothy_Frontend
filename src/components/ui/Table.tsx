import { DataTable, DataTableProps } from "primereact/datatable";
import { DataTableValueArray } from "primereact/datatable";

type TableProps<T extends DataTableValueArray> =
  DataTableProps<T> & {
    children: React.ReactNode;
  };

export const Table = <T extends DataTableValueArray>({
  children,
  ...props
}: TableProps<T>) => {
    return(
        <DataTable
            paginator
            rows={10}
            rowsPerPageOptions={[5,10,15]}
            emptyMessage="No hay datos disponibles"
            {...props}
        >
            {children}
        </DataTable>
    );
};