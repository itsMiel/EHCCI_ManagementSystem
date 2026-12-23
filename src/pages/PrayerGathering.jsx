import { useState } from "react";

import PageBanner from "../components/PageBanner";
import AttendanceList from "../components/AttendanceList";
import Pagination from "../components/Pagination";
import DateSelector from "../components/DateSelector";
import FilterTab from "../components/FilterTab";
import Searchbar from "../components/Searchbar";
import StatCard from "../components/StatCard";
import TotalCard from "../components/TotalCard";
import FloatingButton from "../components/FloatingButton";
import FloatingButtonMenu from "../components/FloatingButtonMenu";
import AddAttendee from "../modals/AddAttendee";
import AddInviteAttendee from "../modals/AddInviteAttendee";
import {
  createPrayerGatheringHandlers,
  filterPrayerGatheringMembers,
  PRAYER_GATHERING_ADD_OPTIONS,
  PRAYER_GATHERING_FILTER_OPTIONS,
} from "../utils/prayer-gathering/PrayerGatheringUtils";
import {
  getPaginationData,
  PAGINATION_PAGE_SIZE,
} from "../utils/shared/PaginationUtils";

import PrayerGathering_Banner from "../assets/PrayerGathering_Banner.png";
import { prayerGathering } from "../data/summaryCards";

function PrayerGathering() {
  const [search, setSearch] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [activeAddModal, setActiveAddModal] = useState(null);
  const {
    handleCloseAddMenu,
    handleSelectAddModal,
    handleToggleAddMenu,
    handleCloseAddModal,
  } = createPrayerGatheringHandlers(setIsAddMenuOpen, setActiveAddModal);

  const filteredMembers = filterPrayerGatheringMembers(
    [],
    search,
    selectedFilter,
  );
  const {
    totalPages,
    currentPage,
    paginatedItems: paginatedMembers,
  } = getPaginationData(filteredMembers, page);

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={PrayerGathering_Banner}
          imageAlt="Church members"
          title="Prayer Gathering"
          description="Come together in Prayer, strengthen your Faith, and find Peace in God's presence."
        />

        <div className="relative z-0 -mt-6 flex min-h-screen flex-col rounded-t-3xl bg-cards-background p-3 shadow-[0_-4px_10px_rgba(0,0,0,0.12)] sm:-mx-4 lg:-mx-8">
          <Searchbar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
          <div className="mt-4 flex flex-1 flex-col gap-1.5">
            <TotalCard {...prayerGathering.total} />
            <StatCard stats={prayerGathering.stats} />

            <div className="mt-1.5">
              <DateSelector value={date} onChange={setDate} />
            </div>

            <div className=" mt-5 flex flex-col gap-3">
              <FilterTab
                options={PRAYER_GATHERING_FILTER_OPTIONS}
                selected={selectedFilter}
                onSelect={(value) => {
                  setSelectedFilter(value);
                  setPage(1);
                }}
              />
            </div>

            <AttendanceList rows={paginatedMembers} />
          </div>

          <div className="mt-auto pt-3">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredMembers.length}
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
      <FloatingButtonMenu
        isOpen={isAddMenuOpen}
        options={PRAYER_GATHERING_ADD_OPTIONS}
        onClose={handleCloseAddMenu}
        onSelect={handleSelectAddModal}
      />
      <FloatingButton isOpen={isAddMenuOpen} onClick={handleToggleAddMenu} />
      <AddAttendee
        isOpen={activeAddModal === "existing"}
        onClose={handleCloseAddModal}
      />
      <AddInviteAttendee
        isOpen={activeAddModal === "invite"}
        onClose={handleCloseAddModal}
      />
    </main>
  );
}

export default PrayerGathering;
