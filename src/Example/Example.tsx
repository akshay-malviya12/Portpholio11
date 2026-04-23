// // // import { useMemo, useEffect, useState } from "react";
// // // import { Container, Card } from "react-bootstrap";
// // // import { useNavigate } from "react-router-dom";

// // // import ActionButtons from "../table/ActionButton";
// // // import Search from "../User/Search";
// // // import DataTable from "../table/Datatables";
// // // import PageSizeSelect from "../table/PageSizeSelect";

// // // import {
// // //   useReactTable,
// // //   getCoreRowModel,
// // //   getSortedRowModel,
// // //   getFilteredRowModel,
// // //   getPaginationRowModel,
// // // } from "@tanstack/react-table";
// // // import type { ColumnDef } from "@tanstack/react-table";

// // // export type User = {
// // //   id: number;
// // //   name: string;
// // //   email: string;
// // //   role: string;
// // //   status: string;
// // // };

// // // const GetUser = () => {
// // //   const navigate = useNavigate();

// // //   /* ===== State ===== */
// // //   const [data, setData] = useState<User[]>([]);
// // //   const [selectedRow, setSelectedRow] = useState<User | null>(null);
// // //   const [globalFilter, setGlobalFilter] = useState("");

// // //   const [pagination, setPagination] = useState({
// // //     pageIndex: 0,
// // //     pageSize: 10,
// // //   });

// // //   /* ===== Handlers ===== */
// // //   const handleAdd = () => navigate("/user/add");

// // //   const handleUpdate = () => {
// // //     if (!selectedRow) return alert("Please select a row first");
// // //     navigate(`/user/update/${selectedRow.id}`);
// // //   };

// // //   const handleDelete = () => {
// // //     if (!selectedRow) return alert("Please select a row first");
// // //     alert(`Deleted user ID: ${selectedRow.id}`);
// // //   };

// // //   /* ===== Static Data (API later) ===== */
// // //   useEffect(() => {
// // //     setData([
// // //       { id: 1, name: "Satyam", email: "a@gmail.com", role: "Admin", status: "Active" },
// // //       { id: 2, name: "Ravi", email: "r@gmail.com", role: "User", status: "Inactive" },
// // //       { id: 3, name: "Aman", email: "aman@gmail.com", role: "User", status: "Active" },
// // //       { id: 4, name: "Neha", email: "neha@gmail.com", role: "Admin", status: "Active" },
// // //       { id: 5, name: "Satyam", email: "a@gmail.com", role: "Admin", status: "Active" },
// // //       { id: 6, name: "Ravi", email: "r@gmail.com", role: "User", status: "Inactive" },
// // //       { id: 7, name: "Aman", email: "aman@gmail.com", role: "User", status: "Active" },
// // //       { id: 8, name: "Neha", email: "neha@gmail.com", role: "Admin", status: "Active" },
// // //       { id: 9, name: "Satyam", email: "a@gmail.com", role: "Admin", status: "Active" },
// // //       { id: 10, name: "Ravi", email: "r@gmail.com", role: "User", status: "Inactive" },
// // //       { id: 11, name: "Aman", email: "aman@gmail.com", role: "User", status: "Active" },
// // //       { id: 12, name: "Neha", email: "neha@gmail.com", role: "Admin", status: "Active" },
// // //     ]);
// // //   }, []);

// // //   /* ===== Columns ===== */
// // //   const columns = useMemo<ColumnDef<User>[]>(() => [
// // //     {
// // //       id: "srNo",
// // //       header: "Sr. No.",
// // //       enableSorting: false,
// // //       cell: ({ row, table }) => {
// // //         const { pageIndex, pageSize } = table.getState().pagination;
// // //         return pageIndex * pageSize + row.index + 1;
// // //       },
// // //     },
// // //     { header: "ID", accessorKey: "id" },
// // //     { header: "Name", accessorKey: "name" },
// // //     { header: "Email", accessorKey: "email" },
// // //     { header: "Role", accessorKey: "role" },
// // //     { header: "Status", accessorKey: "status" },
// // //   ], []);

// // //   /* ===== TanStack Table Instance ===== */
// // //   const table = useReactTable({
// // //     data,
// // //     columns,
// // //     state: { globalFilter, pagination },
// // //     onGlobalFilterChange: setGlobalFilter,
// // //     onPaginationChange: setPagination,
// // //     globalFilterFn: "includesString",
// // //     getCoreRowModel: getCoreRowModel(),
// // //     getSortedRowModel: getSortedRowModel(),
// // //     getFilteredRowModel: getFilteredRowModel(),
// // //     getPaginationRowModel: getPaginationRowModel(),
// // //   });

// // //   /* ===== UI ===== */
// // //   return (
// // //     <Container fluid className="p-3">
// // //       <Card className="shadow-sm">
// // //         <Card.Body>

// // //           {/* Action Buttons */}
// // //           <ActionButtons
// // //             onAdd={handleAdd}
// // //             onUpdate={handleUpdate}
// // //             onDelete={handleDelete}
// // //           />

// // //           {/* Top Controls */}
// // //           <div className="d-flex justify-content-between align-items-center mb-2">
// // //             <PageSizeSelect
// // //               pageSize={pagination.pageSize}
// // //               onChange={(size) =>
// // //                 setPagination({ pageIndex: 0, pageSize: size })
// // //               }
// // //             />

// // //             <Search
// // //               value={globalFilter}
// // //               onChange={setGlobalFilter}
// // //             />
// // //           </div>

// // //           {/* ✅ ONLY THIS */}
// // //           <DataTable
// // //             table={table}
// // //             selectedRow={selectedRow}
// // //             setSelectedRow={setSelectedRow}
// // //             data={data}
// // //           />

// // //         </Card.Body>
// // //       </Card>
// // //     </Container>
// // //   );
// // // };

// // // export default GetUser;


// // // Admin – User Management (Company Standard)
// // import { useMemo, useRef, useState, useEffect } from "react";
// // import { Container, Card, Button } from "react-bootstrap";
// // import {
// //   useReactTable,
// //   getCoreRowModel,
// //   getSortedRowModel,
// //   getFilteredRowModel,
// //   getPaginationRowModel,

// //   flexRender,
// // } from "@tanstack/react-table";
// // import type { SortingState } from "@tanstack/react-table";
// // import type { ColumnDef } from "@tanstack/react-table";
// // import { useNavigate } from "react-router-dom";
// // import Search from "../User/Search";
// // import TableData from "../table/Data.json";

// // type User = {
// //   id: number;
// //   name: string;
// //   email: string;
// //   role: string;
// //   status: string;
// // };

// // const GetUser = () => {
// //   const navigate = useNavigate();
// //   const tableRef = useRef<HTMLTableElement>(null);
// //    const [loading, setLoading] = useState(true);

// //   const [data, setData] = useState<User[]>([]);
// //   const [selectedRow, setSelectedRow] = useState<User | null>(null);
// //   const [globalFilter, setGlobalFilter] = useState("");
// //   const [sorting, setSorting] = useState<SortingState>([]);


// //   const [pagination, setPagination] = useState({
// //     pageIndex: 0,
// //     pageSize: 10,
// //   });

// //   // 🔹 Buttons
// //   const handleAdd = () => navigate("/user/add");

// //   const handleUpdate = () => {
// //     if (!selectedRow) return alert("Please select a row first!");
// //     navigate(`/user/update/${selectedRow.id}`);
// //   };

// //   const handleDelete = () => {
// //     if (!selectedRow) return alert("Please select a row first!");
// //     alert(`Deleted user ID: ${selectedRow.id}`);
// //   };
// //   useEffect(() => {
// //   setLoading(true);
// //     setData(TableData as User[]);
// //     setLoading(false);
// //   }, []);
 
// //   // useEffect(() => {
// //   //   const handleClickOutside = (event: MouseEvent) => {
// //   //     if (
// //   //       tableRef.current &&
// //   //       !tableRef.current.contains(event.target as Node)
// //   //     ) {
// //   //       setSelectedRow(null); // 🔥 unselect
// //   //     }
// //   //   };

// //   //   document.addEventListener("mousedown", handleClickOutside);

// //   //   return () => {
// //   //     document.removeEventListener("mousedown", handleClickOutside);
// //   //   };
// //   // }, []);

// //   useEffect(() => {
// //     const handleClickOutside = (event: MouseEvent) => {
// //       if (!tableRef.current) return;

// //       // 🔥 ignore clicks inside table
// //       if (tableRef.current.contains(event.target as Node)) return;

// //       setSelectedRow(null);
// //     };

// //     document.addEventListener("click", handleClickOutside);
// //     return () => {
// //       document.removeEventListener("click", handleClickOutside);
// //     };
// //   }, []);

// //   const columns = useMemo<ColumnDef<User>[]>(() => [
// //     {
// //       id: "srNo",
// //       header: "Sr. No.",
// //       enableSorting: false,
// //       cell: ({ row, table }) => {
// //         const { pageIndex, pageSize } = table.getState().pagination;
// //         // Use current page row position
// //         const rowNumberInPage = table.getRowModel().rows.findIndex(r => r.id === row.id);

// //         return pageIndex * pageSize + rowNumberInPage + 1;

// //       },
// //     },
// //     { header: "ID", accessorKey: "id", enableSorting: true },
// //     { header: "Name", accessorKey: "name", enableSorting: true },
// //     { header: "Email", accessorKey: "email", enableSorting: true },
// //     { header: "Role", accessorKey: "role", enableSorting: true },
// //     { header: "Status", accessorKey: "status", enableSorting: true },
// //   ], []);

// //   const table = useReactTable({
// //     data,
// //     columns,
// //     state: { globalFilter, pagination, sorting },
// //     // onGlobalFilterChange: setGlobalFilter,
// //     onGlobalFilterChange: (value) => {
// //       setGlobalFilter(value);
// //       setPagination(prev => ({
// //         ...prev,
// //         pageIndex: 0,   // 🔥 RESET TO FIRST PAGE
// //       }));
// //     },
// //     onPaginationChange: setPagination,
// //     autoResetPageIndex: false,
// //     onSortingChange: setSorting,   // <-- MUST
// //     globalFilterFn: "includesString",
// //     getCoreRowModel: getCoreRowModel(),
// //     getSortedRowModel: getSortedRowModel(),
// //     getFilteredRowModel: getFilteredRowModel(),
// //     getPaginationRowModel: getPaginationRowModel(),
// //   });


// // //   const getPageNumbers = () => {
// // //   const pageCount = table.getPageCount();
// // //   const current = pagination.pageIndex;
// // //   const maxPageButtons = 6; // show 6 numbers only

// // //   if (pageCount <= maxPageButtons) {
// // //     return Array.from({ length: pageCount }, (_, i) => i + 1);
// // //   }

// // //   const start = Math.max(1, current - 2);
// // //   const end = Math.min(pageCount, current + 3);

// // //   const pages = [];

// // //   if (start > 1) {
// // //     pages.push(1);
// // //     if (start > 2) pages.push("...");
// // //   }

// // //   for (let i = start; i <= end; i++) {
// // //     pages.push(i);
// // //   }

// // //   if (end < pageCount) {
// // //     if (end < pageCount - 1) pages.push("...");
// // //     pages.push(pageCount);
// // //   }

// // //   return pages;
// // // };
// // const totalPages = table.getPageCount();
// // const currentPage = pagination.pageIndex;

// // const getPageNumbers = () => {
// //   const maxPages = 5;
// //   let start = Math.max(0, currentPage - 2);
// //   let end = Math.min(totalPages - 1, start + maxPages - 1);

// //   // If remaining pages are less than maxPages, shift start
// //   if (end - start + 1 < maxPages) {
// //     start = Math.max(0, end - maxPages + 1);
// //   }

// //   const pages = [];
// //   for (let i = start; i <= end; i++) {
// //     pages.push(i);
// //   }
// //   return pages;
// // };

// // if (loading) return <h3>Loading...</h3>;
// //   return (
// //     <Container fluid className="p-3">
// //       <Card className="shadow-sm">
// //         <Card.Body>
// //           {/* Action Buttons */}

// //           <div className="mt-4 d-flex gap-2 pb-4">
// //             <Button onClick={handleAdd}>Add</Button>
// //             <Button
// //               onClick={(e) => {
// //                 e.stopPropagation(); // 🔥 MOST IMPORTANT
// //                 handleUpdate();
// //               }}>Update</Button>
// //             <Button variant="danger" onClick={(e) => {
// //               e.stopPropagation(); // 🔥
// //               handleDelete();
// //             }}>
// //               Delete
// //             </Button>
// //           </div>
// //           {/* Top Controls */}
// //           <div className="d-flex justify-content-between mb-2 ">
// //             <select
// //               className="form-select form-select-sm w-auto"
// //               value={pagination.pageSize}
// //               onChange={(e) =>
// //                 setPagination({ pageIndex: 0, pageSize: Number(e.target.value) })
// //               }
// //             >
// //               {[10, 20, 50, 100].map(v => (
// //                 <option key={v} value={v}>{v}</option>
// //               ))}
// //             </select>

// //             <Search
// //               value={table.getState().globalFilter ?? ""}
// //               onChange={(value) => {
// //                 table.setGlobalFilter(value);
// //                 table.setPageIndex(0);
// //               }}
// //             />



// //             {/* <input
// //               className="form-control form-control-sm"
// //               style={{ width: 220 }}
// //               placeholder="Search...
// //               value={globalFilter}
// //               onChange={(e) => table.setGlobalFilter(e.target.value)}
// //             /> */}
// //           </div>

// //           {/* Table */}
// //           <div className="table-responsive overflow-auto  border rounded-3" style={{ maxHeight: "500px" }}>
// //           <table ref={tableRef} className="table table-bordered table-hover text-center ">
// //             <thead className="table-light  position-sticky top-0 custom-table-header ">
// //               {table.getHeaderGroups().map(hg => (
// //                 <tr key={hg.id}>
// //                   {hg.headers.map(h => (
// //                     <th
// //                       key={h.id}
// //                       onClick={h.column.getToggleSortingHandler()}
// //                       style={{ cursor: h.column.getCanSort() ? "pointer" : "default" }}
// //                     >
// //                       {flexRender(h.column.columnDef.header, h.getContext())}
// //                       {h.column.getIsSorted() === "asc" && " 🔼"}
// //                       {h.column.getIsSorted() === "desc" && " 🔽"}
// //                     </th>
// //                   ))}
// //                 </tr>
// //               ))}
// //             </thead>
// //             <tbody>
// //               {table.getRowModel().rows.map(row => (
// //                 <tr
// //                   key={row.id}
// //                   className={selectedRow?.id === row.original.id ? "table-primary" : ""}

// //                   onClick={() => {
// //                     // e.stopPropagation();
// //                     setSelectedRow(prev =>
// //                       prev?.id === row.original.id ? null : row.original
// //                     );
// //                   }}
// //                 >
// //                   {row.getVisibleCells().map(cell => (
// //                     <td key={cell.id}>
// //                       {flexRender(cell.column.columnDef.cell, cell.getContext())}
// //                     </td>
// //                   ))}
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //           </div>

// //           {/* Pagination */}
// //           {/* <div className="d-flex justify-content-end gap-2">
// //             <Button size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
// //               Prev
// //             </Button>
// //             <span>
// //               Page {pagination.pageIndex + 1} of {table.getPageCount()}
// //             </span>
// //             <Button size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
// //               Next
// //             </Button>
// //           </div> */}
// // {/* 
// //        <div className="d-flex justify-content-between align-items-center mt-3">
// //   <div>
// //     Showing{" "}
// //     {pagination.pageIndex * pagination.pageSize + 1}{" "}
// //     to{" "}
// //     {Math.min((pagination.pageIndex + 1) * pagination.pageSize, data.length)}{" "}
// //     of {data.length} entries
// //   </div>

// //   <ul className="pagination mb-0">
// //     <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
// //         «
// //       </button>
// //     </li>

// //     <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
// //         ‹
// //       </button>
// //     </li>

// //     {getPageNumbers().map((p, idx) => (
// //   <li
// //     key={idx}
// //     className={`page-item ${p === pagination.pageIndex + 1 ? "active" : ""} ${p === "..." ? "disabled" : ""}`}
// //   >
// //     <button
// //       className="page-link"
// //       onClick={() => typeof p === "number" && table.setPageIndex(p - 1)}
// //       disabled={p === "..."}
// //     >
// //       {p}
// //     </button>
// //   </li>
// // ))}


// //     <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
// //         ›
// //       </button>
// //     </li>

// //     <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
// //         »
// //       </button>
// //     </li>
// //   </ul>
// // </div> */}

// // <div className="d-flex justify-content-between align-items-center mt-3">
// //   <div>
// //     Showing{" "}
// //     {pagination.pageIndex * pagination.pageSize + 1}{" "}
// //     to{" "}
// //     {Math.min((pagination.pageIndex + 1) * pagination.pageSize, data.length)}{" "}
// //     of {data.length} entries
// //   </div>

// //   <ul className="pagination mb-0">
// //     <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
// //         «
// //       </button>
// //     </li>

// //     <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
// //         ‹
// //       </button>
// //     </li>

// //     {/* Page numbers fixed to 5 */}
// //     {getPageNumbers().map((pageIndex) => (
// //       <li
// //         key={pageIndex}
// //         className={`page-item ${pagination.pageIndex === pageIndex ? "active" : ""}`}
// //       >
// //         <button className="page-link" onClick={() => table.setPageIndex(pageIndex)}>
// //           {pageIndex + 1}
// //         </button>
// //       </li>
// //     ))}

// //     <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
// //         ›
// //       </button>
// //     </li>

// //     <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
// //       <button className="page-link" onClick={() => table.setPageIndex(totalPages - 1)} disabled={!table.getCanNextPage()}>
// //         »
// //       </button>
// //     </li>
// //   </ul>
// // </div>

// //         </Card.Body>
// //       </Card>
// //     </Container>
// //   );
// // };

// // export default GetUser;


// import { useMemo, useRef, useState, useEffect } from "react";
// import { Container, Card, Button } from "react-bootstrap";
// import {
//   useReactTable,
//   getCoreRowModel,
//   getSortedRowModel,
//   getFilteredRowModel,
//   getPaginationRowModel,

//   flexRender,
// } from "@tanstack/react-table";
// import type { SortingState } from "@tanstack/react-table";
// import type { ColumnDef } from "@tanstack/react-table";
// import { useNavigate } from "react-router-dom";
// import Search from "../User/Search";
// import TableData from "../table/Data.json";

// type User = {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
//   status: string;
// };

// const Example = () => {
//   const navigate = useNavigate();
//   const tableRef = useRef<HTMLTableElement>(null);
//   const [loading, setLoading] = useState(true);

//   const [data, setData] = useState<User[]>([]);
//   const [selectedRow, setSelectedRow] = useState<User | null>(null);
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [sorting, setSorting] = useState<SortingState>([]);


//   const [pagination, setPagination] = useState({
//     pageIndex: 0,
//     pageSize: 10,
//   });

//   // 🔹 Buttons
//   const handleAdd = () => navigate("/user/add");

//   const handleUpdate = () => {
//     if (!selectedRow) return alert("Please select a row first!");
//     navigate(`/user/update/${selectedRow.id}`);
//   };

//   const handleDelete = () => {
//     if (!selectedRow) return alert("Please select a row first!");
//     alert(`Deleted user ID: ${selectedRow.id}`);
//   };
//   useEffect(() => {
//     setLoading(true);
//     setData(TableData as User[]);
//     setLoading(false);
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (!tableRef.current) return;

//       // 🔥 ignore clicks inside table
//       if (tableRef.current.contains(event.target as Node)) return;

//       setSelectedRow(null);
//     };

//     document.addEventListener("click", handleClickOutside);
//     return () => {
//       document.removeEventListener("click", handleClickOutside);
//     };
//   }, []);

//   const columns = useMemo<ColumnDef<User>[]>(() => [
//     {
//       id: "srNo",
//       header: "Sr. No.",
//       enableSorting: false,
//       cell: ({ row, table }) => {
//         const { pageIndex, pageSize } = table.getState().pagination;
//         // Use current page row position
//         const rowNumberInPage = table.getRowModel().rows.findIndex(r => r.id === row.id);

//         return pageIndex * pageSize + rowNumberInPage + 1;

//       },
//     },
//     { header: "ID", accessorKey: "id", enableSorting: true },
//     { header: "Name", accessorKey: "name", enableSorting: true },
//     { header: "Email", accessorKey: "email", enableSorting: true },
//     { header: "Role", accessorKey: "role", enableSorting: true },
//     { header: "Status", accessorKey: "status", enableSorting: true },
//   ], []);

//   const table = useReactTable({
//     data,
//     columns,
//     state: { globalFilter, pagination, sorting },
//     // onGlobalFilterChange: setGlobalFilter,
//     onGlobalFilterChange: (value) => {
//       setGlobalFilter(value);
//       setPagination(prev => ({
//         ...prev,
//         pageIndex: 0,   // 🔥 RESET TO FIRST PAGE
//       }));
//     },
//     onPaginationChange: setPagination,
//     autoResetPageIndex: false,
//     onSortingChange: setSorting,   // <-- MUST
//     globalFilterFn: "includesString",
//     getCoreRowModel: getCoreRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//   });


//   const totalPages = table.getPageCount();
//   const currentPage = pagination.pageIndex;

//   const getPageNumbers = () => {
//     const maxPages = 5;
//     let start = Math.max(0, currentPage - 2);
//     let end = Math.min(totalPages - 1, start + maxPages - 1);

//     // If remaining pages are less than maxPages, shift start
//     if (end - start + 1 < maxPages) {
//       start = Math.max(0, end - maxPages + 1);
//     }

//     const pages = [];
//     for (let i = start; i <= end; i++) {
//       pages.push(i);
//     }
//     return pages;
//   };

//   if (loading) return <h3>Loading...</h3>;
//   return (
//     <Container fluid className="p-1">
//       <Card className="shadow-sm ">
//         <Card.Body>
//           {/* Top Controls */}
//           <div className="d-flex justify-content-between mb-2 ">
//             <select
//               className="form-select form-select-sm w-auto"
//               value={pagination.pageSize}
//               onChange={(e) =>
//                 setPagination({ pageIndex: 0, pageSize: Number(e.target.value) })
//               }
//             >
//               {[10, 20, 50, 100].map(v => (
//                 <option key={v} value={v}>{v}</option>
//               ))}
//             </select>

//             {/* For Searching */}

//             <Search
//               value={table.getState().globalFilter ?? ""}
//               onChange={(value) => {
//                 table.setGlobalFilter(value);
//                 table.setPageIndex(0);
//               }}
//             />

//           </div>

//           {/* Table */}
//           <div className="table-responsive overflow-auto  border rounded-3" style={{ maxHeight: "480px" }}>
//             <table ref={tableRef} className="table table-bordered table-hover text-center ">
//               <thead className="table-light  position-sticky top-0 custom-table-header ">
//                 {table.getHeaderGroups().map(hg => (
//                   <tr key={hg.id}>
//                     {hg.headers.map(h => (
//                       <th
//                         key={h.id}
//                         onClick={h.column.getToggleSortingHandler()}
//                         style={{ cursor: h.column.getCanSort() ? "pointer" : "default" }}
//                       >
//                         {flexRender(h.column.columnDef.header, h.getContext())}
//                         {h.column.getIsSorted() === "asc" && " 🔼"}
//                         {h.column.getIsSorted() === "desc" && " 🔽"}
//                       </th>
//                     ))}
//                   </tr>
//                 ))}
//               </thead>
//               <tbody>
//                 {table.getRowModel().rows.map(row => (
//                   <tr
//                     key={row.id}
//                     className={selectedRow?.id === row.original.id ? "table-primary" : ""}

//                     onClick={() => {
//                       // e.stopPropagation();
//                       setSelectedRow(prev =>
//                         prev?.id === row.original.id ? null : row.original
//                       );
//                     }}
//                   >
//                     {row.getVisibleCells().map(cell => (
//                       <td key={cell.id}>
//                         {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>


//           <div className="d-flex justify-content-between align-items-center mt-3">
//             <div>
//               Showing{" "}
//               {pagination.pageIndex * pagination.pageSize + 1}{" "}
//               to{" "}
//               {Math.min((pagination.pageIndex + 1) * pagination.pageSize, data.length)}{" "}
//               of {data.length} entries
//             </div>

//             <ul className="pagination mb-0">
//               <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
//                 <button className="page-link" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
//                   «
//                 </button>
//               </li>

//               <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
//                 <button className="page-link" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
//                   ‹
//                 </button>
//               </li>

//               {/* Page numbers fixed to 5 */}
//               {getPageNumbers().map((pageIndex) => (
//                 <li
//                   key={pageIndex}
//                   className={`page-item ${pagination.pageIndex === pageIndex ? "active" : ""}`}
//                 >
//                   <button className="page-link" onClick={() => table.setPageIndex(pageIndex)}>
//                     {pageIndex + 1}
//                   </button>
//                 </li>
//               ))}

//               <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
//                 <button className="page-link" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
//                   ›
//                 </button>
//               </li>

//               <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
//                 <button className="page-link" onClick={() => table.setPageIndex(totalPages - 1)} disabled={!table.getCanNextPage()}>
//                   »
//                 </button>
//               </li>
//             </ul>
//           </div>

//           {/* Action Buttons */}

//           <div className="mt-1 d-flex gap-1 pb-2">
//             <Button onClick={handleAdd}>Add</Button>
//             <Button
//               onClick={(e) => {
//                 e.stopPropagation(); // MOST IMPORTANT
//                 handleUpdate();
//               }}>Update</Button>
//             <Button variant="danger" onClick={(e) => {
//               e.stopPropagation();
//               handleDelete();
//             }}>
//               Delete
//             </Button>
//           </div>

//         </Card.Body>
//       </Card>
//     </Container>
//   );
// };

// export default Example;

import { useEffect, useState } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import Table from "../component/table/Table";
import type { User } from "../component/table/types";
import TableData from "../component/table/Data.json";

const Example = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<User[]>([]);
  const [selectedRow, setSelectedRow] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setData(TableData as User[]);
    setLoading(false);
  }, []);

  const handleAdd = () => navigate("/user/add");
  const handleUpdate = () => {
    if (!selectedRow) return alert("Please select a row first!");
    navigate(`/user/update/${selectedRow.id}`);
  };
  const handleDelete = () => {
    if (!selectedRow) return alert("Please select a row first!");
    alert(`Deleted user ID: ${selectedRow.id}`);
  };

  if (loading) return <h3>Loading...</h3>;

  return (
    <Container fluid className="p-1">
      <Card className="shadow-sm ">
        <Card.Body>
          <Table data={data} selectedRow={selectedRow} setSelectedRow={setSelectedRow} />

          <div className="mt-1 d-flex gap-1 pb-2">
            <Button onClick={handleAdd}>Add</Button>
            <Button onClick={handleUpdate}>Update</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Example;


// import { useEffect, useState } from "react";
// import Form from "react-bootstrap/Form";

// export default function SearchBox() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth < 576);
//     check();
//     window.addEventListener("resize", check);
//     return () => window.removeEventListener("resize", check);
//   }, []);

//   return (
//     <Form.Control
//       type="search"
//       placeholder="Search..."
//       disabled={isMobile}
//       className="form-control-sm"
//     />
//   );
// }
