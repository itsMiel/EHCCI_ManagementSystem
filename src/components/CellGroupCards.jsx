function CellGroupCards({ name, address, role, onViewAll }) {
  return (
    <div className="min-w-0 rounded-xl px-3 py-2 border border-border bg-cards-background shadow-xs">
      <div className="flex flex-col gap-3 p-2">
        <div className="flex flex-row gap-4">
          <div className="h-16 w-16 shrink-0 rounded-full bg-slate-200" />

          <div className="flex min-w-0 flex-col items-start">
            <h2 className="text-md font-semibold text-slate-700">{name}</h2>
            <span className="text-xs font-normal text-slate-400">{address}</span>

            <div className="mt-1 self-start flex items-center justify-center rounded-full bg-icon-bg/30 px-2 py-1">
              <span className="text-xs font-medium text-icon-color">{role}</span>
            </div>
          </div>
        </div>

        <div className="mt-2 mb-2 flex flex-row gap-2 items-center w-full rounded-lg border border-icon-color/20 bg-icon-bg/10 p-1.5">
          <div className="h-10 w-10 rounded-md bg-icon-color" />

          <div className="flex flex-col">
            <h2 className="text-md font-semibold text-slate-700">Cell Group A</h2>
            <span className="text-xs font-normal text-slate-400">Growing together in christ</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex-col flex gap-1">
            <h2 className="text-sm text-slate-400 leading-none">Members</h2>
            <span className="text-2xl text-slate-700 font-bold leading-none text-center">0</span>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="rounded-lg bg-bgButton text-white px-4 py-1.5 font-medium transition-color s hover:opacity-90 focus-visibe:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton disabled:cursor-not-allowed disabled:opacity-50"
          >
              View All
          </button>
        </div>

      </div>
    </div>
  )
}
export default CellGroupCards