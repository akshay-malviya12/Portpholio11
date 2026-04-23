import { flexRender } from "@tanstack/react-table";

const TableBody = ({ table, selectedRow, onRowSelect }: any) => {
  if (!table) return null; // 🛡 safety (company standard)

  return (
    <tbody>
      {table.getRowModel().rows.map((row: any) => (
        <tr
          key={row.id}
          className={
            selectedRow?.id === row.original.id ? "table-primary" : ""
          }
          onClick={() => onRowSelect(row.original)} // ✅ FIX
          style={{ cursor: "pointer" }}
        >
          {row.getVisibleCells().map((cell: any) => (
            <td key={cell.id}>
              {flexRender(
                cell.column.columnDef.cell,
                cell.getContext()
              )}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

export default TableBody;
