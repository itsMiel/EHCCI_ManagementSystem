import { useState } from 'react'

import Icon from '../components/Icon'
import AttendanceList from '../components/AttendanceList'
import DateSelector from '../components/DateSelector'
import FilterTab from '../components/FilterTab'
import Searchbar from '../components/Searchbar'
import StatCard from '../components/StatCard'
import TotalCard from '../components/TotalCard'

import PrayerGathering_Banner from '../assets/PrayerGathering_Banner.png'
import { members } from '../data/members'
import { prayerGathering } from '../data/summaryCards'

const FILTER_OPTIONS = ['All', 'Leader', 'Invites']

function PrayerGathering() {
  const [search, setSearch] = useState('')
  const [date, setDate] = useState(new Date().toLocaleDateString('en-CA'))
  const [selectedFilter, setSelectedFilter] = useState('All')

  const filteredMembers = members.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = selectedFilter === 'All' || m.category === selectedFilter
    return matchesSearch && matchesFilter
  })

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="px-3 py-5 sm:px-4 lg:px-8">
        {/* Hero Banner */}
        <div className="relative mt-12 w-full rounded-lg shadow-sm">
          <img
            src={PrayerGathering_Banner}
            alt="Church members"
            className="block h-28 w-full rounded-lg object-cover object-center opacity-40 sm:h-64 lg:h-80"
          />

          <div className="absolute inset-0 flex flex-row items-center justify-center gap-3 px-4 text-left sm:px-8 lg:px-12">
            <div className="flex h-12 w-12 shrink-0 justify-center items-center rounded-full bg-icon-bg/50 p-2">
              <Icon name="church" className="shrink-0 text-2xl text-icon-color" />
            </div>

            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-slate-700 sm:text-3xl lg:text-4xl">
                Prayer Gathering
              </h1>
              <p className="mt-1 max-w-xs text-xs font-normal text-slate-400">
                Track attendance, stay connected, and grow together in faith every Sunday.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <TotalCard {...prayerGathering.total} />
          <StatCard stats={prayerGathering.stats} />

          <div className="mt-1.5">
            <DateSelector value={date} onChange={setDate} />
          </div>

          <div className=" mt-5 flex flex-col gap-3">
            <Searchbar value={search} onChange={setSearch} />
            <FilterTab
              options={FILTER_OPTIONS}
              selected={selectedFilter}
              onSelect={setSelectedFilter}
            />
          </div>

          <AttendanceList rows={filteredMembers} />
        </div>
      </div>
    </main>
  )
}

export default PrayerGathering