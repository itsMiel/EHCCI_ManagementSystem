import { MEMBERS, MONTHS, PRESENT, RATE, WEEKS } from "../data/cellgroupData";

function CellGroupPeriodChart({ group, period }) {
  const isMonthly = period === "monthly";
  const labels = isMonthly ? WEEKS : MONTHS;
  const values = isMonthly ? PRESENT[group] : RATE[group];
  const max = isMonthly ? MEMBERS : 100;

  return (
    <div className="mt-2 flex flex-col gap-2">
      {labels.map((label, index) => {
        const value = values[index];
        const percent = (value / max) * 100;

        return (
          <div key={label} className="flex items-center gap-2">
            <span className="w-20 shrink-0 text-xs font-manrope font-semibold text-slate-800">
              {label}
            </span>

            <div className="flex h-7 flex-1 overflow-hidden rounded-md bg-slate-100">
              <div
                style={{ width: `${percent}%` }}
                className="flex items-center justify-center bg-orange-400 transition-all duration-400"
              >
                <span className="text-xs font-manrope font-bold text-white">
                  {isMonthly ? value : `${value}%`}
                </span>
              </div>

              <div
                className="bg-orange-200"
                style={{ width: `${100 - percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CellGroupPeriodChart;
