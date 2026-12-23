import { ChevronRight, ChevronLeft } from "lucide-react";

function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex items-center justify-between py-2.5 px-4 bg-icon-bg/20 rounded-2xl">
      <span className="text-slate-500 font-manrope font-normal text-xs">
        Showing {start}-{end} of {totalItems}
      </span>

      <div className="flex items-center justify-center gap-1">
        <button
          onClick={() => onPageChange(-1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="rounded-xl bg-white p-2 shadow-sm transition-colors duration-200 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="text-slate-700" size={16} />
        </button>

        <span className="text-slate-600 font-manrope text-sm px-2">
          {currentPage} / {totalPages}
        </span>

        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="rounded-xl bg-white p-2 shadow-sm transition-colors duration-200 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <ChevronRight className="text-slate-700" size={16} />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
