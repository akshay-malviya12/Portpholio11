// For Admin Access
import { useMemo, useState, useEffect } from "react";
import { Container, Card, Button } from "react-bootstrap";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
};

const GetUser = () => {
  const navigate = useNavigate();

  const [data, setData] = useState<User[]>([]);
  const [selectedRow, setSelectedRow] = useState<User | null>(null);
  const [globalFilter, setGlobalFilter] = useState("");

  // ✅ pagination state
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  // 🔹 Buttons
  const handleAdd = () => navigate("/user/add");

  const handleUpdate = () => {
    if (!selectedRow) return alert("Please select a row first!");
    navigate(`/user/update/${selectedRow.id}`);
  };

  const handleDelete = () => {
    if (!selectedRow) return alert("Please select a row first!");
    alert(`Deleted user ID: ${selectedRow.id}`);
  };

  // 🔹 Static data (later API)
  useEffect(() => {
    setData([
      { id: 1, name: "Satyam", email: "a@gmail.com", role: "Admin", status: "Active" },
      { id: 2, name: "Ravi", email: "r@gmail.com", role: "User", status: "Inactive" },
      { id: 3, name: "Aman", email: "aman@gmail.com", role: "User", status: "Active" },
      { id: 4, name: "Neha", email: "neha@gmail.com", role: "Admin", status: "Active" },
      { id: 5, name: "Satyam", email: "a@gmail.com", role: "Admin", status: "Active" },
      { id: 6, name: "Ravi", email: "r@gmail.com", role: "User", status: "Inactive" },
      { id: 7, name: "Aman", email: "aman@gmail.com", role: "User", status: "Active" },
      { id: 8, name: "Neha", email: "neha@gmail.com", role: "Admin", status: "Active" },
      { id: 9, name: "Satyam", email: "a@gmail.com", role: "Admin", status: "Active" },
      { id: 10, name: "Ravi", email: "r@gmail.com", role: "User", status: "Inactive" },
      { id: 11, name: "Aman", email: "aman@gmail.com", role: "User", status: "Active" },
      { id: 12, name: "Neha", email: "neha@gmail.com", role: "Admin", status: "Active" },
    ]);
  }, []);

  // 🔹 Columns
  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        header: "Sr. No.",
      enableSorting: false,
      cell: ({ row, table }) => {
        const pageIndex = table.getState().pagination.pageIndex;
        const pageSize = table.getState().pagination.pageSize;
        const rowIndex =
      table.getRowModel().rows.findIndex(r => r.id === row.id);
        return <span>{pageIndex * pageSize + rowIndex + 1}</span>;
        },
      },
      { header: "ID", accessorKey: "id" },
      { header: "Name", accessorKey: "name" },
      { header: "Email", accessorKey: "email" },
      { header: "Role", accessorKey: "role" },
      { header: "Status", accessorKey: "status" },
    ],
    []
  );

  // 🔹 Table instance
  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter,
      pagination,
    },
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // 🔹 No fixed 10 rows now
  const rows = table.getRowModel().rows;

  return (
    <Container fluid className="p-3">
      <h3 className="mb-3">Admin – User Management</h3>

      <Card className="shadow-sm">
        <Card.Body className="table-card-body">
          {/* 🔍 Search */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="d-flex align-items-center gap-2">
              <label>Show</label>
              <select
                className="form-select form-select-sm w-auto"
                value={pagination.pageSize}
                onChange={(e) =>
                  setPagination((prev) => ({
                    ...prev,
                    pageSize: Number(e.target.value),
                    pageIndex: 0,
                  }))
                }
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>

            <input
              type="text"
              className="form-control form-control-sm w-auto"
              style={{ width: "220px" }} // 🔥 smaller width
              placeholder="Search..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
            />
          </div>

          {/* 📊 Table */}
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-light text-center">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        style={{ cursor: header.column.getCanSort() ? "pointer" : "default" }}
                      >
                        <div className="d-flex justify-content-center align-items-end">
                          <span>{flexRender(header.column.columnDef.header, header.getContext())}</span>
                          {header.column.getIsSorted() === "asc" && " 🔼"}
                          {header.column.getIsSorted() === "desc" && " 🔽"}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>

              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className={selectedRow?.id === row.original.id ? "table-primary" : ""}
                    onClick={() => setSelectedRow(row.original)}
                    style={{ cursor: "pointer" }}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* 📄 Pagination */}
            <div className="pagination-wrapper d-flex justify-content-end gap-2 mt-3">
              <Button
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Prev
              </Button>

              <span>
                Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
              </span>

              <Button
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Next
              </Button>
            </div>
          </div>

          {/* 🔘 Action Buttons */}
          <div className="mt-4 d-flex gap-2">
            <Button onClick={handleAdd}>Add</Button>
            <Button onClick={handleUpdate}>Update</Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default GetUser;
