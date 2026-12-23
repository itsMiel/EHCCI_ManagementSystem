import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

import CellLeaderDetails from "../components/CellLeaderDetails";
import CellGroupTable from "../components/CellGroupTable";
import Pagination from "../components/Pagination";

import {
  getPaginationData,
  PAGINATION_PAGE_SIZE,
} from "../utils/shared/PaginationUtils";

function CellGroupDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const group = state?.group;
  const [page, setPage] = useState(1);

  const members = group?.members ?? [];

  const {
    totalPages,
    currentPage,
    paginatedItems: paginatedMembers,
  } = getPaginationData(members, page);

  return (
    <main className="flex min-h-dvh w-full flex-col gap-3 bg-cards-background px-2.5 pt-18">
      <div className="flex flex-col px-2 py-3">
        <button
          type="button"
          onClick={() => navigate("/cell-group")}
          aria-label="Go back to Cell Group"
          className="flex size-9 cursor-pointer items-center justify-center self-start rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <CellLeaderDetails group={group} />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-sm font-semibold text-slate-500 font-manrope">
            Cell Group Members
          </h2>
          <span className="text-xs font-manrope font-semibold text-slate-500">
            {group.members.length} Members
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          {paginatedMembers.map((member) => (
            <CellGroupTable
              key={member.id}
              name={member.name}
              address={member.address}
            />
          ))}
        </div>
      </div>

      <div className="mt-auto py-3">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={members.length}
          pageSize={PAGINATION_PAGE_SIZE}
          onPageChange={(direction) =>
            setPage(Math.max(1, Math.min(totalPages, currentPage + direction)))
          }
        />
      </div>
    </main>
  );
}

export default CellGroupDetails;
