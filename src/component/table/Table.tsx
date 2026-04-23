import { useMemo, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";

import type { ColumnDef, SortingState } from "@tanstack/react-table";
import type { User } from "./types";
import Search from "./Search";
import Pagination from "./Pagination";
import PageSizeSelect from "./PageSizeSelect";


type Props = {
  data: User[];
  selectedRow: User | null;
//   setSelectedRow: (user: User | null) => void;
  setSelectedRow: Dispatch<SetStateAction<User | null>>;

};

const Table = ({ data, selectedRow, setSelectedRow }: Props) => {
  const tableRef = useRef<HTMLTableElement>(null);

  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const columns = useMemo<ColumnDef<User>[]>(() => [
    {
      id: "srNo",
      header: "Sr. No.",
      enableSorting: false,
      cell: ({ row, table }) => {
        const { pageIndex, pageSize } = table.getState().pagination;
        const rowNumberInPage = table.getRowModel().rows.findIndex(r => r.id === row.id);
        return pageIndex * pageSize + rowNumberInPage + 1;
      },
    },
    { header: "ID", accessorKey: "id", enableSorting: true },
    { header: "Name", accessorKey: "name", enableSorting: true },
    { header: "Email", accessorKey: "email", enableSorting: true },
    { header: "Role", accessorKey: "role", enableSorting: true },
    { header: "Status", accessorKey: "status", enableSorting: true },
  ], []);

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, pagination, sorting },
    onGlobalFilterChange: (value) => {
      setGlobalFilter(value);
      setPagination(prev => ({ ...prev, pageIndex: 0 }));
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div>
      <div className="d-flex justify-content-between mb-2">
        <PageSizeSelect
          pageSize={pagination.pageSize}
          onChange={(size) => setPagination({ pageIndex: 0, pageSize: size })}
        />

        <Search value={globalFilter} onChange={setGlobalFilter} />
      </div>

      <div className="table-responsive overflow-auto border rounded-3" style={{ maxHeight: "480px" }}>
        <table ref={tableRef} className="table table-bordered table-hover text-center">
          <thead className="table-light position-sticky top-0 custom-table-header ">
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map(h => (
                  <th
                    key={h.id}
                    onClick={h.column.getToggleSortingHandler()}
                    style={{ cursor: h.column.getCanSort() ? "pointer" : "default" }}
                  >
                    {flexRender(h.column.columnDef.header, h.getContext())}
                    {h.column.getIsSorted() === "asc" && " 🔼"}
                    {h.column.getIsSorted() === "desc" && " 🔽"}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr
                key={row.id}
                className={selectedRow?.id === row.original.id ? "table-primary" : ""}
                onClick={() =>
                  setSelectedRow(prev => (prev?.id === row.original.id ? null : row.original))
                }
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination table={table} pagination={pagination} data={data} />
    </div>
  );
};

export default Table;
