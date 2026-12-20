import { MONTHS, RATE } from '../data/cellgroupData'

function CellGroupYearlyChart({ group }) {
  return (

    <div className="mt-2 flex flex-col gap-2">
      {MONTHS.map((month, i) => {
        const rate = RATE[group][i]

        return (
          <div key={month} className="flex items-center gap-2">

            <span className="w-20 shrink-0 text-xs font-manrope font-semibold text-slate-800">
              {month}
            </span>

            <div className="flex h-7 flex-1 overflow-hidden rounded-md bg-slate-100">
              <div
                style={{ width: `${rate}%` }}
                className="flex items-center justify-center bg-orange-400 transition-all duration-400"
              >
                <span className="text-xs font-manrope font-bold text-white">
                  {rate}%
                </span>
              </div>
              
                <div className="bg-orange-200" style={{ width: `${100 - rate}%` }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default CellGroupYearlyChart