import { useState } from 'react'
import Legend from './Legend'
import OverviewAction from './OverviewAction'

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

      <OverviewAction
        actions={PERIODS}
        value={active}
        onChange={handlingChange}
      />
      <Legend />
    </div>
  )
}

export default AttendanceOverviewHeader