import { SUNDAY_DAILY, PRAYER_DAILY } from '../data/attendanceOverviewData'

function AttendanceWeeklyChart() {
  const weeklyRows = SUNDAY_DAILY.map((day, index) => ({
    label: day.label,
    sunday: day,
    prayer: PRAYER_DAILY[index],
  }))

  const maxTotal = Math.max(
    1,
    ...weeklyRows.flatMap(({ sunday, prayer }) => [
      sunday.Kid + sunday.Youth + sunday.Parent,
      prayer.attendance,
    ])
  )

  return (
    <div className="space-y-4">
      {weeklyRows.map(({ label, sunday, prayer }) => {
        const sundayTotal = sunday.Kid + sunday.Youth + sunday.Parent

        return (
          <div key={label} className="grid grid-cols-[3rem_1fr] gap-2">
            <span className="pt-1 text-xs font-semibold font-manrope text-slate-800">
              {label}
            </span>

            <div className="space-y-2">
              {label === 'Sun' && (
                <div className="flex items-center gap-2">
                  <span className="w-24 shrink-0 text-xs font-manrope font-semibold text-slate-800">
                    Sunday Service
                  </span>

                  <div className="flex h-6 flex-1 overflow-hidden rounded bg-slate-100">
                    <div
                      className="h-full bg-green-400"
                      style={{ width: `${(sunday.Kid / maxTotal) * 100}%` }}
                    />

                    <div
                      className="h-full bg-blue-400"
                      style={{ width: `${(sunday.Youth / maxTotal) * 100}%` }}
                    />

                    <div
                      className="h-full bg-pink-400"
                      style={{ width: `${(sunday.Parent / maxTotal) * 100}%` }}
                    />
                  </div>

                  <span className="text-xs">{sundayTotal}</span>
                </div>
              )}

              {label === 'Wed' && (
                <div className="flex items-center gap-2">
                  <span className="w-24 shrink-0 text-xs font-manrope font-semibold text-slate-800">
                    Prayer Gathering
                  </span>

                  <div className="flex h-6 flex-1 overflow-hidden rounded bg-slate-100">
                    <div
                      className="h-full bg-amber-400"
                      style={{ width: `${(prayer.attendance / maxTotal) * 100}%` }}
                    />
                  </div>

                  <span className="text-xs">{prayer.attendance}</span>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AttendanceWeeklyChart