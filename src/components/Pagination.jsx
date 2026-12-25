import { ChevronRight, ChevronLeft } from "lucide-react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="w-fit px-2 py-1.5 flex items-center bg-slate-200 rounded-xl">
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(-1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="rounded-lg bg-white p-1.5 shadow-sm transition-colors duration-200 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="text-slate-700" size={16} />
        </button>
        <span className="text-xs font-manrope font-medium text-slate-500">
          Previous
        </span>
      </div>
      <span className="text-slate-600 font-manrope text-sm px-2">
        {currentPage} / {totalPages}
      </span>

      <div className="flex items-center gap-1">
        <span className="text-xs font-manrope font-medium text-slate-500">
          Next
        </span>
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="rounded-lg bg-white p-1.5 shadow-sm transition-colors duration-200 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <ChevronRight className="text-slate-700" size={16} />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
