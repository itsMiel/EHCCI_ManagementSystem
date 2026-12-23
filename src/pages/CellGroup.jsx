import { useState } from "react";

import CellGroup_Banner from "../assets/CellGroup_Banner.png";

import PageBanner from "../components/PageBanner";
import StatCard from "../components/StatCard";
import TotalCard from "../components/TotalCard";
import Searchbar from "../components/Searchbar";
import FilterTab from "../components/FilterTab";
import CellGroupCards from "../components/CellGroupCards";
import Pagination from "../components/Pagination";
import FloatingButton from "../components/FloatingButton";
import AddCellGroup from "../modals/AddCellGroup";
import ViewCellGroup from "../modals/ViewCellGroup";
import {
  filterCellGroupMembers,
  CELL_GROUP_FILTER_OPTIONS,
} from "../utils/cell-group/ViewCellGroupUtils";
import { createCellGroupHandlers } from "../utils/cell-group/CellGroupUtils";
import {
  getPaginationData,
  PAGINATION_PAGE_SIZE,
} from "../utils/shared/PaginationUtils";

import { cellGroups } from "../data/cellgroupData";
import { cellGroup } from "../data/summaryCards";

function CellGroup() {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [activeAddModal, setActiveAddModal] = useState(null);
  const [groups, setGroups] = useState(cellGroups);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const {
    handleAddCellGroup,
    handleOpenAddCellGroup,
    handleOpenViewCellGroup,
    handleCloseCellGroupModal,
  } = createCellGroupHandlers(setGroups, setActiveAddModal);

  const filteredCellGroups = filterCellGroupMembers(
    groups,
    search,
    selectedFilter,
  );
  const {
    totalPages,
    currentPage,
    paginatedItems: paginatedCellGroups,
  } = getPaginationData(filteredCellGroups, page);

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={CellGroup_Banner}
          imageAlt="Cell group members"
          title="Cell Group"
          description="A place where friendships grow, faith is strengthened, and lives are shared through meaningful fellowship."
        />

        <div className="relative z-10 -mt-6 flex min-h-screen flex-col rounded-t-3xl bg-cards-background p-3 shadow-[0_-4px_10px_rgba(0,0,0,0.12)] sm:-mx-4 lg:-mx-8">
          <Searchbar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
          <div className="mt-4 flex flex-1 flex-col gap-1.5">
            <TotalCard {...cellGroup.total} value={String(groups.length)} />
            <StatCard stats={cellGroup.stats} />

            <div className=" mt-5 flex flex-col gap-3">
              <FilterTab
                options={CELL_GROUP_FILTER_OPTIONS}
                selected={selectedFilter}
                onSelect={(value) => {
                  setSelectedFilter(value);
                  setPage(1);
                }}
              />
            </div>

            <div className="mt-5">
              <h2 className="mb-2 text-base font-medium text-slate-700">
                Cell Group List
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {paginatedCellGroups.map((group) => (
                  <CellGroupCards
                    key={group.id}
                    {...group}
                    onViewAll={() => {
                      setSelectedGroup(group);
                      handleOpenViewCellGroup();
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-auto pt-3">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredCellGroups.length}
                pageSize={PAGINATION_PAGE_SIZE}
                onPageChange={(direction) =>
                  setPage(
                    Math.max(1, Math.min(totalPages, currentPage + direction)),
                  )
                }
              />
            </div>
          </div>
        </div>
      </div>
      <FloatingButton
        isOpen={activeAddModal === "add-cell-group"}
        onClick={handleOpenAddCellGroup}
      />
      {activeAddModal === "view" && (
        <ViewCellGroup
          group={selectedGroup}
          onClose={handleCloseCellGroupModal}
        />
      )}
      {activeAddModal === "add-cell-group" && (
        <AddCellGroup
          onClose={handleCloseCellGroupModal}
          onSubmit={handleAddCellGroup}
        />
      )}
    </main>
  );
}

export default CellGroup;
