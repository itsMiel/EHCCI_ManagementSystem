import { useState } from 'react'

import PageBanner from '../components/PageBanner'
import AttendanceList from '../components/AttendanceList'
import DateSelector from '../components/DateSelector'
import FilterTab from '../components/FilterTab'
import Searchbar from '../components/Searchbar'
import StatCard from '../components/StatCard'
import TotalCard from '../components/TotalCard'
import FloatingButton from '../components/FloatingButton'
import FloatingButtonMenu from '../components/FloatingButtonMenu'
import AddAttendee from '../components/modals/AddAttendee'
import AddInviteAttendee from '../components/modals/AddInviteAttendee'
import {
  filterPrayerGatheringMembers,
  PRAYER_GATHERING_ADD_OPTIONS,
  PRAYER_GATHERING_FILTER_OPTIONS,
} from '../components/utils/PrayerGatheringUtils'

import PrayerGathering_Banner from '../assets/PrayerGathering_Banner.png'
import { members } from '../data/members'
import { prayerGathering } from '../data/summaryCards'

function PrayerGathering() {
  const [search, setSearch] = useState('')
  const [date, setDate] = useState(new Date().toLocaleDateString('en-CA'))
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false)
  const [activeAddModal, setActiveAddModal] = useState(null)

  const filteredMembers = filterPrayerGatheringMembers(
    members,
    search,
    selectedFilter
  )

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={PrayerGathering_Banner}
          imageAlt="Church members"
          title="Prayer Gathering"
          description="Come together in Prayer, strengthen your Faith, and find Peace in God's presence."
        />

        <div className="relative min-h-screen z-10 -mt-4 sm:-mx-4 lg:-mx-8 rounded-t-2xl bg-cards-background shadow-[0_-4px_10px_rgba(0,0,0,0.12)] p-3">
          <div className="mt-2 flex flex-col gap-1.5">
            <TotalCard {...prayerGathering.total} />
            <StatCard stats={prayerGathering.stats} />

            <div className="mt-1.5">
              <DateSelector value={date} onChange={setDate} />
            </div>

            <div className=" mt-5 flex flex-col gap-3">
              <Searchbar value={search} onChange={setSearch} />
              <FilterTab
                options={PRAYER_GATHERING_FILTER_OPTIONS}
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
        options={PRAYER_GATHERING_ADD_OPTIONS}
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
      <AddInviteAttendee
        isOpen={activeAddModal === 'invite'}
        onClose={() => setActiveAddModal(null)}
      />
    </main>
  )
}

export default PrayerGathering