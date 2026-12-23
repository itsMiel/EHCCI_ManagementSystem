import AttendanceTable from "./AttendanceTable";

function AttendanceList({ rows = [] }) {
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
          <p className="text-sm text-slate-400 font-inter">
            Add attendee to get started.
          </p>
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
