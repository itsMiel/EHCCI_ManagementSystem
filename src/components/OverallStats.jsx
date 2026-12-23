function OverallStats({ Icon, title, subtitle, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-cards-background px-3 py-2.5 shadow-xs">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-icon-bg/30">
          <Icon
            size={24}
            strokeWidth={1.75}
            fill="currentColor"
            className="text-totalCards"
            aria-hidden="true"
          />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="font-inter text-base font-medium leading-snug text-slate-800">
            {title}
          </span>
          <span className="font-inter text-sm leading-relaxed text-slate-500">
            {subtitle}
          </span>
        </div>
      </div>
      <span className="font-inter text-4xl font-bold leading-none text-totalCards">
        {value}
      </span>
    </div>
  );
}

export default OverallStats;
