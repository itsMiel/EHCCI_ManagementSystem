import CategoryBadge from "./CategoryBadge";

function AttendanceTable({ name, address, time, category }) {
  return (
    <div className="flex items-start justify-between rounded-xl border border-border bg-white px-3 py-2 font-inter">
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-700">{name}</p>
        <p className="text-xs text-slate-500">{address}</p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-xs text-slate-500">{time}</span>
        <CategoryBadge category={category} />
      </div>
    </div>
  );
}

export default AttendanceTable;