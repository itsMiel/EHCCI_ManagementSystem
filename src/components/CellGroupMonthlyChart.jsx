import { MEMBERS, WEEKS, PRESENT } from '../data/cellgroupData'

function CellGroupMonthlyChart({ group }) {
  return (
    <div className="mt-2 flex flex-col gap-2">
      {WEEKS.map((week, i) => {
        const present = PRESENT[group][i]
        const percent = (present / MEMBERS) * 100

        return (
          <div key={week} className="flex items-center gap-2">

            <span className="w-20 shrink-0 text-xs font-manrope font-semibold text-slate-800">
              {week}
            </span>

            <div className="flex h-7 flex-1 overflow-hidden rounded-md bg-slate-100">
              <div
                style={{ width: `${percent}%` }}
                className="flex items-center justify-center bg-orange-400 transition-all duration-400"
              >
                <span className="text-xs font-manrope font-bold text-white">
                  {present}
                </span>
              </div>
              
                <div className="bg-orange-200" style={{ width: `${100 - percent}%` }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default CellGroupMonthlyChart