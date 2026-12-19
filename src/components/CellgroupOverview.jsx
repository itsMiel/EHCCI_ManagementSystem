import CellgroupOverviewHeader from './CellgroupOverviewHeader'
import CellgroupStat from './CellgroupStat'
import { cellGroupOverviewStats } from '../data/cellgroupData'

function CellgroupOverview() {
  return (
    <div className="flex flex-col justify-center rounded-xl shadow-sm bg-cards-background px-3 py-2.5 mt-5">
      <CellgroupOverviewHeader />

      <CellgroupStat stats={cellGroupOverviewStats} />
    </div>
  )
}

export default CellgroupOverview
