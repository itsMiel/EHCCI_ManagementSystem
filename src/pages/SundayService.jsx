import { useState } from "react";

import PageBanner from "../components/PageBanner";
import TotalCard from "../components/TotalCard";
import StatCard from "../components/StatCard";
import Searchbar from "../components/Searchbar";
import FilterTab from "../components/FilterTab";
import DateSelector from "../components/DateSelector";
import AttendanceList from "../components/AttendanceList";
import FloatingButton from "../components/FloatingButton";
import FloatingButtonMenu from "../components/FloatingButtonMenu";
import AddAttendee from "../modals/AddAttendee";
import AddNewAttendee from "../modals/AddNewAttendee";
import Pagination from "../components/Pagination";
import {
  createSundayServiceHandlers,
  filterSundayServiceMembers,
  getSundayServiceStats,
  SUNDAY_SERVICE_ADD_OPTIONS,
  SUNDAY_SERVICE_FILTER_OPTIONS,
} from "../utils/sunday-service/SundayServiceUtils";
import {
  getPaginationData,
  PAGINATION_PAGE_SIZE,
} from "../utils/shared/PaginationUtils";

import { sundayService } from "../data/summaryCards";
import { members } from "../data/members";
import SundayService_Banner from "../assets/SundayService_Banner.png";

function SundayService() {
  const [search, setSearch] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [activeAddModal, setActiveAddModal] = useState(null);
  const [attendees, setAttendees] = useState(members);
  const {
    handleAddAttendee,
    handleCloseAddMenu,
    handleSelectAddModal,
    handleToggleAddMenu,
    handleCloseAddModal,
  } = createSundayServiceHandlers(
    setAttendees,
    setIsAddMenuOpen,
    setActiveAddModal,
  );

  const filteredMembers = filterSundayServiceMembers(
    attendees,
    search,
    selectedFilter,
  );
  const {
    totalPages,
    currentPage,
    paginatedItems: paginatedMembers,
  } = getPaginationData(filteredMembers, page);
  const stats = getSundayServiceStats(attendees);

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={SundayService_Banner}
          imageAlt="Church members"
          title="Sunday Service"
          description="Track attendance, stay connected, and grow together in faith every Sunday."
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
            <TotalCard
              {...sundayService.total}
              value={String(attendees.length)}
            />
            <StatCard stats={stats} />

            <div className="mt-1.5">
              <DateSelector value={date} onChange={setDate} />
            </div>

            <div className=" mt-5 flex flex-col gap-3">
              <FilterTab
                options={SUNDAY_SERVICE_FILTER_OPTIONS}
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
        options={SUNDAY_SERVICE_ADD_OPTIONS}
        onClose={handleCloseAddMenu}
        onSelect={handleSelectAddModal}
      />
      <FloatingButton isOpen={isAddMenuOpen} onClick={handleToggleAddMenu} />
      <AddAttendee
        isOpen={activeAddModal === "existing"}
        onClose={handleCloseAddModal}
        onSubmit={handleAddAttendee}
      />
      <AddNewAttendee
        isOpen={activeAddModal === "new"}
        onClose={handleCloseAddModal}
        onSubmit={handleAddAttendee}
      />
    </main>
  );
}

export default SundayService;
