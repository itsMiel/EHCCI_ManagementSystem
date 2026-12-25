import { useState } from "react";

import PageBanner from "../components/PageBanner";
import ServiceCard from "../components/ServiceCard";
import FilterTab from "../components/FilterTab";
import AttendanceList from "../components/AttendanceList";
import FloatingButton from "../components/FloatingButton";
import FloatingButtonMenu from "../components/FloatingButtonMenu";
import AddAttendee from "../modals/AddAttendee";
import AddNewAttendee from "../modals/AddNewAttendee";
import Pagination from "../components/Pagination";
import SaveAction from "../components/SaveAction";
import {
  createSundayServiceHandlers,
  filterSundayServiceMembers,
  getSundayServiceStats,
  SUNDAY_SERVICE_ADD_OPTIONS,
  SUNDAY_SERVICE_FILTER_OPTIONS,
} from "../utils/sunday-service/SundayServiceUtils";
import { getPaginationData } from "../utils/shared/PaginationUtils";

import { members } from "../data/members";
import SundayService_Banner from "../assets/SundayService_Banner.png";

function SundayService() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [activeAddModal, setActiveAddModal] = useState(null);
  const [attendees, setAttendees] = useState(members);
  const [recordDate, setRecordDate] = useState("");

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
    "",
    selectedFilter,
  );

  const {
    totalPages,
    currentPage,
    paginatedItems: paginatedMembers,
  } = getPaginationData(filteredMembers, page);

  const stats = getSundayServiceStats(attendees);
  const dateLabel = "Dec 23, 2026";
  const timeLabel = "Started at 7:30 AM";
  const isRecording = Boolean(recordDate) || attendees.length > 0;

  const handleSave = () => {
    console.log(recordDate, attendees);
  };

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={SundayService_Banner}
          imageAlt="Church members"
          title="Sunday Service"
          description="Manage Sunday service attendance."
        />

        <div className="relative z-10 -mt-6 flex min-h-screen flex-col rounded-t-3xl bg-cards-background p-3 pb-20 shadow-[0_-4px_10px_rgba(0,0,0,0.12)] sm:-mx-4 lg:-mx-8">
          <div className="mt-1.5 flex flex-1 flex-col gap-1.5">
            <ServiceCard
              subtitle="Current Service"
              label="Attendees"
              value={String(attendees.length)}
              stats={stats}
              dateLabel={dateLabel}
              timeLabel={timeLabel}
            />

            <div className="mt-5">
              <FilterTab
                options={SUNDAY_SERVICE_FILTER_OPTIONS}
                selected={selectedFilter}
                onSelect={(value) => {
                  setSelectedFilter(value);
                  setPage(1);
                }}
              />
            </div>

            <AttendanceList
              rows={paginatedMembers}
              onStartRecord={setRecordDate}
              isRecording={isRecording}
            />

            {filteredMembers.length > 10 && (
              <div className="mr-auto mt-3">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(direction) =>
                    setPage(
                      Math.max(
                        1,
                        Math.min(totalPages, currentPage + direction),
                      ),
                    )
                  }
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {isRecording && (
        <>
          <SaveAction
            onClick={handleSave}
            label="Save Attendance"
            className="fixed bottom-4 left-4 z-20 shadow-lg"
          />
          <FloatingButtonMenu
            isOpen={isAddMenuOpen}
            options={SUNDAY_SERVICE_ADD_OPTIONS}
            onClose={handleCloseAddMenu}
            onSelect={handleSelectAddModal}
          />
          <FloatingButton
            isOpen={isAddMenuOpen}
            onClick={handleToggleAddMenu}
          />
        </>
      )}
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