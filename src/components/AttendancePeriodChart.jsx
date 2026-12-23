import { getChartRows } from "../utils/attendance/AttendancePeriodUtils";

function AttendancePeriodChart({
  period = "monthly",
  activity = "Sunday Service",
}) {
  const isMonthly = period === "monthly";
  const rows = getChartRows(period, activity);

  return (
    <div className="mt-2 flex flex-col gap-2">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center gap-2">
          <span className="w-20 shrink-0 text-xs font-manrope font-semibold text-slate-800">
            {row.label}
          </span>

          <div className="relative flex h-7 flex-1 overflow-hidden rounded-md bg-slate-100">
            {row.segments.map((segment, i) => (
              <div
                key={i}
                className={`h-full transition-all duration-500 ease-in-out ${segment.color}`}
                style={{ width: `${segment.width}%` }}
              />
            ))}

            {!isMonthly && (
              <span
                className="pointer-events-none absolute inset-y-0 flex -translate-x-1/2 items-center text-xs font-bold text-white transition-all duration-500 ease-in-out"
                style={{ left: `${row.percent / 2}%` }}
              >
                {Math.round(row.percent)}%
              </span>
            )}
          </div>

          {isMonthly && <span className="text-xs">{row.value}</span>}
        </div>
      ))}
    </div>
  );
}

export default AttendancePeriodChart;
