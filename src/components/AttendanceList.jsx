import { useRef } from "react";
import { Plus } from "lucide-react";
import AttendanceTable from "./AttendanceTable";

function AttendanceList({ rows = [], onStartRecord }) {
  const dateInputRef = useRef(null);

  return (
    <section>
      <h2 className="mb-2 mt-5 text-sm font-semibold text-slate-700 font-manrope">
        Attendance List
      </h2>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-bgColor p-8 shadow-sm">
          <span className="text-base font-semibold text-slate-500 font-inter">
            No attendance records yet.
          </span>
          <p className="text-center text-sm text-slate-400 font-inter">
            Click the button below to start new attendance record.
          </p>

          <button
            type="button"
            onClick={() => dateInputRef.current.showPicker()}
            className="mt-3 flex cursor-pointer items-center gap-2 rounded-xl bg-bgButton px-4 py-2 text-sm font-semibold text-white font-manrope hover:opacity-90"
          >
            <Plus size={18} aria-hidden="true" />
            Start New Record
          </button>

          <input
            ref={dateInputRef}
            type="date"
            onChange={(e) => e.target.value && onStartRecord(e.target.value)}
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      ) : (
        <div className="flex flex-col gap-1.5 pb-24">
          {rows.map((member) => (
            <AttendanceTable key={member.id} {...member} />
          ))}
        </div>
      )}
    </section>
  );
}

export default AttendanceList;