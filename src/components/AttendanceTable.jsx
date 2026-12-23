import CategoryBadge from "./CategoryBadge";

function AttendanceTable({ name, contact, address, time, category }) {
  return (
    <div className="relative rounded-2xl border border-border bg-white px-4 py-3 pb-10">
      <span className="absolute right-3 top-2 text-xs text-slate-500">
        {time}
      </span>

      <dl className="p-1 grid grid-cols-[4.5rem_1fr] items-baseline gap-y-1.5 text-sm">
        {" "}
        <dt className="text-xs text-slate-500 font-inter">Name:</dt>
        <dd className="font-medium text-slate-700 font-inter">{name}</dd>
        <dt className="text-xs text-slate-500 font-inter">Contact:</dt>
        <dd className="font-medium text-slate-700 font-inter">{contact}</dd>
        <dt className="text-xs text-slate-500 font-inter">Address:</dt>
        <dd className="font-medium text-slate-700 font-inter">{address}</dd>
      </dl>

      <div className="border-t border-border mt-3 pt-1">
        <CategoryBadge
          category={category}
          className="absolute bottom-3 right-3 font-inter"
        />
      </div>
    </div>
  );
}

export default AttendanceTable;
