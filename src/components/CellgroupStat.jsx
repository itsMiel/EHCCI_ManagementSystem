function CellgroupStat({ stats }) {
  return (
    <div className="mt-3 flex divide-x divide-slate-200 rounded-lg bg-slate-100 px-3 py-2.5 shadow-xs">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="flex flex-1 flex-col items-start gap-2 px-3 first:pl-0 last:pr-0"
        >
          <h2 className="font-inter text-sm font-medium text-slate-700">
            {stat.label}
          </h2>
          <span className="ml-5 font-inter text-4xl font-bold leading-none text-slate-700">
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default CellgroupStat;
