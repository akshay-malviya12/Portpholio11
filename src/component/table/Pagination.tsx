import type { Table } from "@tanstack/react-table";
import type {User} from "./types";
type Props = {
  table: Table<any>;
  pagination: { pageIndex: number; pageSize: number };
  data: User[];
};

const Pagination = ({ table, pagination,data }: Props) => {
  const totalPages = table.getPageCount();
  const currentPage = pagination.pageIndex;

const getPageNumbers = () => {
    const maxPages = 5;
    let start = Math.max(0, currentPage - 2);
    let end = Math.min(totalPages - 1, start + maxPages - 1);

    // If remaining pages are less than maxPages, shift start
    if (end - start + 1 < maxPages) {
      start = Math.max(0, end - maxPages + 1);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
      <div className="d-flex justify-content-between align-items-center mt-3">
            <div>
              Showing{" "}
              {pagination.pageIndex * pagination.pageSize + 1}{" "}
              to{" "}
              {Math.min((pagination.pageIndex + 1) * pagination.pageSize, data.length)}{" "}
              of {data.length} entries
            </div>

            <ul className="pagination mb-0">
              <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
                  «
                </button>
              </li>

              <li className={`page-item ${!table.getCanPreviousPage() ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                  ‹
                </button>
              </li>

              {/* Page numbers fixed to 5 */}
              {getPageNumbers().map((pageIndex) => (
                <li
                  key={pageIndex}
                  className={`page-item ${pagination.pageIndex === pageIndex ? "active" : ""}`}
                >
                  <button className="page-link" onClick={() => table.setPageIndex(pageIndex)}>
                    {pageIndex + 1}
                  </button>
                </li>
              ))}

              <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                  ›
                </button>
              </li>

              <li className={`page-item ${!table.getCanNextPage() ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => table.setPageIndex(totalPages - 1)} disabled={!table.getCanNextPage()}>
                  »
                </button>
              </li>
            </ul>
          </div>

        
  );
};

export default Pagination;
