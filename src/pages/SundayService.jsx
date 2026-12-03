import { useState } from 'react'

import PageBanner from '../components/PageBanner'
import TotalCard from '../components/TotalCard'
import StatCard from '../components/StatCard'
import Searchbar from '../components/Searchbar'
import FilterTab from '../components/FilterTab'
import DateSelector from '../components/DateSelector'
import AttendanceList from '../components/AttendanceList'
import FloatingButton from '../components/FloatingButton'
import FloatingButtonMenu from '../components/FloatingButtonMenu'
import AddAttendee from '../components/modals/AddAttendee'
import AddNewAttendee from '../components/modals/AddNewAttendee'
import {
  filterSundayServiceMembers,
  SUNDAY_SERVICE_ADD_OPTIONS,
  SUNDAY_SERVICE_FILTER_OPTIONS,
} from '../components/utils/SundayServiceUtils'

import { sundayService } from '../data/summaryCards'
import { members } from '../data/members'
import SundayService_Banner from '../assets/SundayService_Banner.png'

function SundayService() {
  const [search, setSearch] = useState('')
  const [date, setDate] = useState(new Date().toLocaleDateString('en-CA'))
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false)
  const [activeAddModal, setActiveAddModal] = useState(null)

  const filteredMembers = filterSundayServiceMembers(
    members,
    search,
    selectedFilter
  )

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">

        <PageBanner
          image={SundayService_Banner}
          imageAlt="Church members"
          title="Sunday Service"
          description="Track attendance, stay connected, and grow together in faith every Sunday."
        />
        <div className="relative min-h-screen z-10 -mt-4 sm:-mx-4 lg:-mx-8 rounded-t-2xl bg-cards-background shadow-[0_-4px_10px_rgba(0,0,0,0.12)] p-3">
          <div className="mt-2 flex flex-col gap-1.5">
            <TotalCard {...sundayService.total} />
            <StatCard stats={sundayService.stats} />

            <div className="mt-1.5">
              <DateSelector value={date} onChange={setDate} />
            </div>

            <div className=" mt-5 flex flex-col gap-3">
              <Searchbar value={search} onChange={setSearch} />
              <FilterTab
                options={SUNDAY_SERVICE_FILTER_OPTIONS}
                selected={selectedFilter}
                onSelect={setSelectedFilter}
              />
            </div>

            <AttendanceList rows={filteredMembers} />
          </div>
        </div>
      </div>
      <FloatingButtonMenu
        isOpen={isAddMenuOpen}
        options={SUNDAY_SERVICE_ADD_OPTIONS}
        onClose={() => setIsAddMenuOpen(false)}
        onSelect={(modal) => {
          setIsAddMenuOpen(false)
          setActiveAddModal(modal)
        }}
      />
      <FloatingButton onClick={() => setIsAddMenuOpen((open) => !open)} />
      <AddAttendee
        isOpen={activeAddModal === 'existing'}
        onClose={() => setActiveAddModal(null)}
      />
      <AddNewAttendee
        isOpen={activeAddModal === 'new'}
        onClose={() => setActiveAddModal(null)}
      />
    </main>
  )
}

export default SundayService