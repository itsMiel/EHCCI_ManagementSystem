import { useState } from 'react'

import PageBanner from '../components/PageBanner'
import TotalCard from '../components/TotalCard'
import StatCard from '../components/StatCard'
import Searchbar from '../components/Searchbar'
import FilterTab from '../components/FilterTab'
import ReviewUserAccount from '../components/modals/ReviewUserAccount'
import ViewUserAccount from '../components/modals/ViewUserAccount'
import AccountList from '../components/AccountList'
import {
  ADMINISTRATION_FILTER_OPTIONS,
  createAdministrationAccountHandlers,
  filterAdministrationAccounts,
  getAdministrationStats,
} from '../components/utils/AdministrationUtils'

import { Account } from '../data/members'

import { administration } from '../data/summaryCards'
import SundayService_Banner from '../assets/SundayService_Banner.png'

function Administration() {
  const [search, setSearch] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [activeModal, setActiveModal] = useState(null)
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [accounts, setAccounts] = useState(Account)

  const closeAccountModal = () => {
    setActiveModal(null)
    setSelectedAccount(null)
  }

  const { handleReject, handleAccept, handleSetInactive } =
    createAdministrationAccountHandlers(setAccounts, closeAccountModal)

  const filteredAccounts = filterAdministrationAccounts(
    accounts,
    search,
    selectedFilter
  )
  const stats = getAdministrationStats(accounts)

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={SundayService_Banner}
          imageAlt="Administration Banner"
          title="Administration"
          description="Manage user accounts and review pending requests."
        />

        <div className="relative min-h-screen z-10 -mt-4 sm:-mx-4 lg:-mx-8 rounded-t-2xl bg-cards-background shadow-[0_-4px_10px_rgba(0,0,0,0.12)] p-3">
          <div className="mt-2 flex flex-col gap-1.5">
            <TotalCard {...administration.total} value={String(accounts.length)} />
            <StatCard stats={stats} />

            <div className="mt-5 flex flex-col gap-3">
              <Searchbar value={search} onChange={setSearch} />
              <FilterTab
                options={ADMINISTRATION_FILTER_OPTIONS}
                selected={selectedFilter}
                onSelect={setSelectedFilter}
              />
            </div>
          </div>

          <AccountList
            rows={filteredAccounts}
            onReview={(account) => {
              setSelectedAccount(account)
              setActiveModal('review')
            }}
            onView={(account) => {
              setSelectedAccount(account)
              setActiveModal('view')
            }}
          />
        </div>
      </div>

      <ReviewUserAccount
        isOpen={activeModal === 'review'}
        account={selectedAccount}
        onClose={closeAccountModal}
        onReject={handleReject}
        onAccept={handleAccept}
      />
      <ViewUserAccount
        isOpen={activeModal === 'view'}
        account={selectedAccount}
        onClose={closeAccountModal}
        onSetInactive={handleSetInactive}
      />
    </main>
  )
}

export default Administration