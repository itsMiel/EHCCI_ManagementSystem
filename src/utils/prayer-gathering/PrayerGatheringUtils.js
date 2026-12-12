export const PRAYER_GATHERING_FILTER_OPTIONS = ['All', 'Leader', 'Invites']

export const PRAYER_GATHERING_ADD_OPTIONS = [
  { value: 'existing', label: 'Add Attendee' },
  { value: 'invite', label: 'Add Invite Attendee' },
]

export function createPrayerGatheringHandlers(
  setIsAddMenuOpen,
  setActiveAddModal
) {
  return {
    handleCloseAddMenu: () => setIsAddMenuOpen(false),
    handleSelectAddModal: (modal) => {
      setIsAddMenuOpen(false)
      setActiveAddModal(modal)
    },
    handleToggleAddMenu: () => setIsAddMenuOpen((open) => !open),
    handleCloseAddModal: () => setActiveAddModal(null),
  }
}

export function filterPrayerGatheringMembers(members, search, selectedFilter) {
  return members.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      selectedFilter === 'All' || member.category === selectedFilter

    return matchesSearch && matchesFilter
  })
}