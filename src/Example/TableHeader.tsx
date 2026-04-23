import { flexRender } from "@tanstack/react-table";

const TableHeader = ({ table }: { table : any}) => {
  //  if (!table) return null; // 🛡 safety
  return (
    <thead className="custom-table-header text-white text-center">
      {table.getHeaderGroups().map((hg: any) => (
        <tr key={hg.id}>
          {hg.headers.map((h: any) => (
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
  );
};

export default TableHeader;
