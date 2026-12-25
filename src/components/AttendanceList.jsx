import { useRef } from "react";
import { Plus, Save } from "lucide-react";
import AttendanceTable from "./AttendanceTable";

function AttendanceList({ rows = [], onStartRecord, isRecording = false }) {
  const dateInputRef = useRef(null);

  return (
    <section>
        <h2 className="mb-3 mt-2 text-md font-semibold text-slate-700 font-manrope">
          Attendees List
        </h2>
      {rows.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-100 px-5 py-6 shadow-xs">
          <span className="text-base font-semibold text-slate-500 font-inter">
            No attendance records yet.
          </span>
          <p className="text-center text-xs text-slate-400 font-inter">
            {isRecording
              ? "Tap the + button to add attendees."
              : "Click the button below to start new attendance record."}
          </p>

          {!isRecording && (
            <button
              type="button"
              onClick={() => dateInputRef.current.showPicker()}
              className="mt-3 flex cursor-pointer items-center gap-1 rounded-xl bg-bgButton px-4 py-2.5 text-xs font-semibold text-white font-manrope hover:opacity-90"
            >
              <Plus size={18} aria-hidden="true" />
              Start New Record
            </button>
          )}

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
        <div className="flex flex-col gap-1">
          {rows.map((member) => (
            <AttendanceTable key={member.id} {...member} />
          ))}
        </div>
      )}
    </section>
  );
}

export default AttendanceList;