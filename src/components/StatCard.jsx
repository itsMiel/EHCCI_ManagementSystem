function StatCard({ stats }) {
  return (
    <div className="flex divide-x divide-slate-200 rounded-lg bg-white p-4 border border-border">
      {stats.map((stat) => (
        <div key={stat.id} className="flex flex-1 flex-col px-4 first:pl-0 last:pr-0">
          <span className="text-sm text-slate-400">{stat.label}</span>
          <span className="text-2xl font-semibold text-slate-700">{stat.value}</span>
        </div>
      ))}
    </div>
  )
}

export default StatCard