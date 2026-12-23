import { Calendar } from "lucide-react";

function DateFilter() {
  return (
    <div className="flex flex-col gap-3 mt-3">
      <div className="flex justify-between items-center gap-2">
        <span className="font-manrope text-xs font-medium text-slate-800">
          Attendance period
        </span>
        <span className="font-manrope text-xs font-medium text-slate-800">
          This Week
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 text-icon-color" />
          <span className="text-sm font-manrope text-slate-800 font-medium">
            Dec 14 - 20, 2026
          </span>
        </div>

        <span className="font-manrope text-xs font-medium text-slate-500">
          Saturday meeting: December 19, 2026
        </span>
      </div>
    </div>
  );
}

export default DateFilter;
