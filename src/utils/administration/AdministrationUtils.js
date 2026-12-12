export const ADMINISTRATION_FILTER_OPTIONS = ['All', 'Pastor', 'Leader', 'Pending']

export const ADMINISTRATION_ADD_OPTIONS = [
  { value: 'existing', label: 'View User Account' },
  { value: 'new', label: 'Review User Account' },
]

export function filterAdministrationAccounts(accounts, search, selectedFilter) {
  const normalizedSearch = search.trim().toLowerCase()

  return accounts.filter((account) => {
    const matchesSearch = [account.name, account.email].some((value) =>
      value?.toLowerCase().includes(normalizedSearch)
    )
    const matchesFilter =
      selectedFilter === 'All' ||
      account.role === selectedFilter ||
      account.status === selectedFilter

    return matchesSearch && matchesFilter
  })
}

export function getAdministrationStats(accounts) {
  return [
    { id: 1, label: 'Pastor', value: String(accounts.filter((account) => account.role === 'Pastor').length) },
    { id: 2, label: 'Leader', value: String(accounts.filter((account) => account.role === 'Leader').length) },
    { id: 3, label: 'Pending', value: String(accounts.filter((account) => account.status === 'Pending').length) },
  ]
}

export function rejectAdministrationAccount(accounts, accountId) {
  return accounts.filter((account) => account.id !== accountId)
}

export function acceptAdministrationAccount(accounts, accountId) {
  return accounts.map((account) =>
    account.id === accountId ? { ...account, status: 'Active' } : account
  )
}

export function setAdministrationAccountInactive(accounts, accountId) {
  return accounts.map((account) =>
    account.id === accountId ? { ...account, status: 'Inactive' } : account
  )
}

export function createAdministrationAccountHandlers(
  setAccounts,
  closeAccountModal
) {
  return {
    handleReject: (account) => {
      setAccounts((currentAccounts) =>
        rejectAdministrationAccount(currentAccounts, account.id)
      )
      closeAccountModal()
    },
    handleAccept: (account) => {
      setAccounts((currentAccounts) =>
        acceptAdministrationAccount(currentAccounts, account.id)
      )
      closeAccountModal()
    },
    handleSetInactive: (account) => {
      setAccounts((currentAccounts) =>
        setAdministrationAccountInactive(currentAccounts, account.id)
      )
      closeAccountModal()
    },
  }
}

export function createAdministrationPageHandlers(
  setAccounts,
  setActiveModal,
  setSelectedAccount
) {
  const closeAccountModal = () => {
    setActiveModal(null)
    setSelectedAccount(null)
  }

  return {
    closeAccountModal,
    handleReviewAccount: (account) => {
      setSelectedAccount(account)
      setActiveModal('review')
    },
    handleViewAccount: (account) => {
      setSelectedAccount(account)
      setActiveModal('view')
    },
    ...createAdministrationAccountHandlers(setAccounts, closeAccountModal),
  }
}