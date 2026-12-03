import { useState } from 'react'

import CellGroup_Banner from '../assets/CellGroup_Bannner.png'

import PageBanner from '../components/PageBanner'
import StatCard from '../components/StatCard'
import TotalCard from '../components/TotalCard'
import Searchbar from '../components/Searchbar'
import FilterTab from '../components/FilterTab'
import CellGroupCards from '../components/CellGroupCards'
import FloatingButton from '../components/FloatingButton'
import FloatingButtonMenu from '../components/FloatingButtonMenu'
import ViewCellGroup from '../components/modals/ViewCellGroup'
import {
  filterCellGroupMembers,
  CELL_GROUP_ADD_OPTIONS,
  CELL_GROUP_FILTER_OPTIONS,
} from '../components/utils/ViewCellgroupUtils'

import { cellGroups } from '../data/members'
import { cellGroup } from '../data/summaryCards'

function CellGroup() {
  const [search, setSearch] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false)
  const [activeAddModal, setActiveAddModal] = useState(null)

  const filteredCellGroups = filterCellGroupMembers(
    cellGroups,
    search,
    selectedFilter
  )

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={CellGroup_Banner}
          imageAlt="Cell group members"
          title="Cell Group"
          description="Grow in faith, strengthen your relationship with God, and connect through fellowship and prayer with your cell group."
        />

        <div className="relative min-h-screen z-10 -mt-4 sm:-mx-4 lg:-mx-8 rounded-t-2xl bg-cards-background shadow-[0_-4px_10px_rgba(0,0,0,0.12)] p-3">
          <div className="mt-2 flex flex-col gap-1.5">
            <TotalCard {...cellGroup.total} />
            <StatCard stats={cellGroup.stats} />

            <div className=" mt-5 flex flex-col gap-3">
              <Searchbar value={search} onChange={setSearch} showFilter={false} />
              <FilterTab
                options={CELL_GROUP_FILTER_OPTIONS}
                selected={selectedFilter}
                onSelect={setSelectedFilter}
              />
            </div>

            <div className="mt-5">
              <h2 className="mb-2 text-base font-medium text-slate-700">
                Cell Group List
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {filteredCellGroups.map((group) => (
                  <CellGroupCards
                    key={group.id}
                    {...group}
                    onViewAll={() => setActiveAddModal('view')}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <FloatingButtonMenu 
        isOpen={isAddMenuOpen}
        options={CELL_GROUP_ADD_OPTIONS}
        onClose={() => setIsAddMenuOpen(false)}
        onSelect={(modal) => {
          setIsAddMenuOpen(false)
          setActiveAddModal(modal)
        }}
      />
      <FloatingButton onClick={() => setIsAddMenuOpen((open) => !open)} />
      {activeAddModal === 'view' && (
        <ViewCellGroup onClose={() => setActiveAddModal(null)} />
      )}
    </main>
  )
}

export default CellGroup