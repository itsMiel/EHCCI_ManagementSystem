import { useState } from 'react'
import Legend from './Legend'

const PERIODS = [
  {label: 'Weekly', value: 'weekly'},
  {label: 'Monthly', value: 'monthly'},
  {label: 'Yearly', value: 'yearly'},
]

function AttendanceOverviewHeader() {
  const [active, setActive] = useState('weekly')
  const handlingChange = (value) => setActive(value)
  return (
    <div className="flex flex-col justify-between">
      <div className="flex flex-col">
        <h2 className="text-slate-900 font-manrope font-semibold text-base">Attendance Overview</h2>

        <p className="text-slate-500 font-inter font-base text-xs">Your church activities attendance</p>
      </div>

      <div className="flex w-fit shrink-0 self-end items-center justify-end rounded-full bg-slate-100 p-1 mt-2.5">
        {PERIODS.map((p) => (
          <button 
            key={p.value}
            onClick={() => handlingChange(p.value)}
            className={`px-3 py-1 rounded-full text-xs font-inter font-medium transition-all duration-300 ease-in-out ${
              active === p.value
                ? "bg-white text-textColor shadow-sm"
                : "text-slat-500 hover:text-slate-700"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <Legend />
    </div>
  )
}

export default AttendanceOverviewHeader