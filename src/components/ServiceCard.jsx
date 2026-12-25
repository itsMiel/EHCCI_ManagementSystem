function ServiceCard({ subtitle, label, value, stats, dateLabel, timeLabel }) {
  return (
    <div className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-border bg-white px-3 py-2.5 shadow-xs">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-manrope font-semibold text-slate-500">
          {subtitle}
        </span>

        <div className="flex items-center gap-2">
          <span className="text-3xl font-manrope font-bold text-slate-800">
            {value}
          </span>

          <span className="text-2xl font-manrope font-bold text-slate-800">
            {label}
          </span>
        </div>
        
        {dateLabel && (
          <div className="flex justify-start items-center gap-1.5 -mt-1">
            <span className="text-xs font-manrope text-slate-500">
              {dateLabel}
            </span>

            <span className="text-xs font-manrope text-slate-500">
              {timeLabel}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-row gap-2 border-t border-border pt-2.5">
        {stats.map((stat) => (
          <div key={stat.id} className="flex flex-1 flex-col rounded-xl bg-slate-100 px-2.5 py-1.5">
            <span className="text-xs font-manrope font-semibold leading-snug text-slate-500">
              {stat.label}
            </span>

            <span className="text-xl font-manrope leading-tight font-bold text-slate-800">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiceCard;