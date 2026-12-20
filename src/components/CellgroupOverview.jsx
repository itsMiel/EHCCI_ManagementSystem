import { useState } from 'react'
import CellgroupOverviewHeader from './CellgroupOverviewHeader'
import CellgroupStat from './CellgroupStat'
import CellGroupWeeklyChart from './CellGroupWeeklyChart'
import CellGroupMonthlyChart from './CellGroupMonthlyChart'
import CellGroupYearlyChart from './CellGroupYearlyChart'
import CellGroupDropDown from './CellGroupDropdown'
import { cellGroupOverviewStats, GROUPS } from '../data/cellgroupData'
import OverviewAction from './OverviewAction'
import Legend from './Legend'
import DateFilter from './DateFilter'

const PERIODS = [
  {label: 'Weekly', value: 'weekly'},
  {label: 'Monthly', value: 'monthly'},
  {label: 'Yearly', value: 'yearly'},
]

function CellgroupOverview() {
  const [active, setActive] = useState('weekly')
  const [selectedGroup, setSelectedGroup] = useState('A')
  const handlingChange = (value) => setActive(value)

  return (
    <div className="flex flex-col justify-center rounded-xl shadow-sm bg-cards-background px-3 py-2.5 mt-5">
      <CellgroupOverviewHeader />

      <CellgroupStat stats={cellGroupOverviewStats}/>

      <div className="mt-3.5 flex justify-end items-center border-t border-border">
        <OverviewAction
          actions={PERIODS}
          value={active}
          onChange={handlingChange}
        />
      </div>

      <DateFilter />

      <div className="flex justify-center">
        <Legend type="cellgroup" />
      </div>

      {active !== 'weekly' && (
        <CellGroupDropDown
          value={selectedGroup}
          groups={GROUPS}
          onChange={setSelectedGroup}
        />
      )}

      <div className="mt-4">
        {active === 'monthly' ? (
          <CellGroupMonthlyChart group={selectedGroup} />
        ) : active === 'yearly' ? (
          <CellGroupYearlyChart group={selectedGroup} />
        ) : (
          <CellGroupWeeklyChart />
        )}
      </div>
    </div>
  )
}

export default CellgroupOverview
