function StatCard({ stats }) {
  return (
    <div className="flex divide-x divide-slate-200 rounded-2xl border border-border bg-white px-5 py-4 shadow-xs">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="flex flex-1 flex-col px-4 first:pl-0 last:pr-0"
        >
          <span className="text-sm leading-snug text-slate-500">
            {stat.label}
          </span>
          <span className="text-3xl font-bold leading-tight text-slate-700">
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default StatCard;
