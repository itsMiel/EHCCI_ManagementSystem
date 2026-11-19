import { useState } from 'react'

import Icon from '../components/Icon'
import CellGroup_Banner from '../assets/CellGroup_Bannner.png'

import StatCard from '../components/StatCard'
import TotalCard from '../components/TotalCard'
import Searchbar from '../components/Searchbar'
import CellGroupCards from '../components/CellGroupCards'

import { cellGroup } from '../data/summaryCards'

const cellGroups = [
  {
    id: 1,
    name: 'Jimwell Gallano',
    address: 'Pacac, Guimba, Nueva Ecija',
    role: 'Cell Group Leader',
  },
]

function CellGroup() {
  const [search, setSearch] = useState('')
  const filteredCellGroups = cellGroups.filter((group) =>
    group.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="px-3 py-5 sm:px-4 lg:px-8">
        <div className="relative mt-12 w-full rounded-lg shadow-sm">
          <img
            src={CellGroup_Banner}
            alt="Cell group members"
            className="block h-28 w-full rounded-lg object-cover object-center opacity-40 sm:h-64 lg:h-80"
          />

          <div className="absolute inset-0 flex flex-row items-center justify-center gap-3 px-4 text-left sm:px-8 lg:px-12">
            <div className="flex h-12 w-12 shrink-0 justify-center items-center rounded-full bg-icon-bg/50 p-2">
              <Icon name="users" className="shrink-0 text-2xl text-icon-color" />
            </div>

            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-slate-700 sm:text-3xl lg:text-4xl">
                Cell Group
              </h1>

              <p className="mt-1 max-w-xs text-xs font-normal text-slate-400">
                Grow in faith, strengthen your relationship with God, 
                and connect through fellowship and prayer with your cell group.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <TotalCard {...cellGroup.total} />
          <StatCard stats={cellGroup.stats} />

          <div className=" mt-5 flex flex-col gap-3">
            <Searchbar value={search} onChange={setSearch} showFilter={false} />
          </div>

          <div className="mt-5">
            <h2 className="mb-2 text-base font-medium text-slate-700">
              Cell Group List
            </h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {filteredCellGroups.map((group) => (
                <CellGroupCards key={group.id} {...group} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default CellGroup