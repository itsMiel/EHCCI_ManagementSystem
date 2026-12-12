export const SUNDAY_SERVICE_FILTER_OPTIONS = ['All', 'Parent', 'Youth', 'Kid']

export const SUNDAY_SERVICE_ADD_OPTIONS = [
  { value: 'existing', label: 'Add Attendee' },
  { value: 'new', label: 'Add New Attendee' },
]

export function getSundayServiceStats(members) {
  return SUNDAY_SERVICE_FILTER_OPTIONS.slice(1).map((category, index) => ({
    id: index + 1,
    label: category,
    value: String(
      members.filter((member) => member.category === category).length
    ),
  }))
}

export function createSundayServiceHandlers(
  setAttendees,
  setIsAddMenuOpen,
  setActiveAddModal
) {
  return {
    handleAddAttendee: (newAttendee) => {
      setAttendees((currentAttendees) => {
        const nextId =
          currentAttendees.reduce(
            (highestId, attendee) => Math.max(highestId, attendee.id),
            0
          ) + 1

        return [...currentAttendees, { ...newAttendee, id: nextId }]
      })
      setActiveAddModal(null)
    },
    handleCloseAddMenu: () => setIsAddMenuOpen(false),
    handleSelectAddModal: (modal) => {
      setIsAddMenuOpen(false)
      setActiveAddModal(modal)
    },
    handleToggleAddMenu: () => setIsAddMenuOpen((open) => !open),
    handleCloseAddModal: () => setActiveAddModal(null),
  }
}

export function filterSundayServiceMembers(members, search, selectedFilter) {
  return members.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      selectedFilter === 'All' || member.category === selectedFilter

    return matchesSearch && matchesFilter
  })
}