import { Calendar } from "lucide-react";

function DateFilter({ subtitle, period, dateRange, meetingLabel }) {
  return (
    <div className="flex flex-col gap-3 mt-3">
      <div className="flex justify-between items-center gap-2">
        <span className="font-manrope text-xs font-semibold text-slate-500">
          {subtitle}
        </span>
        <span className="font-manrope text-xs font-medium text-slate-800">
          {period}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-manrope text-xs font-medium text-slate-500">
          {meetingLabel}
        </span>
        <div className="flex items-center gap-2">
          <Calendar className="w-5 text-icon-color" />
          <span className="text-sm font-manrope text-slate-800 font-medium">
            {dateRange}
          </span>
        </div>
      </div>
    </div>
  );
}

export default DateFilter;
