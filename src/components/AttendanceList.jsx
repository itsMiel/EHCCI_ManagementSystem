import AttendanceTable from './AttendanceTable'

function AttendanceList({ rows = [] }) {
  return (
    <section>
      <h2 className="mb-2 mt-5 text-sm font-semibold text-slate-700 font-manrope">
        Attendance List
      </h2>

      <div className="flex flex-col gap-1.5 pb-24">
        {rows.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            No Attendance Found!
          </p>
        ) : (
          rows.map((member) => <AttendanceTable key={member.id} {...member} />)
        )}
      </div>
    </section>
  )
}

export default AttendanceList