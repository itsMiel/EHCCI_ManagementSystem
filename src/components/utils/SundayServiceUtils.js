export const SUNDAY_SERVICE_FILTER_OPTIONS = ['All', 'Parent', 'Youth', 'Kid']

export const SUNDAY_SERVICE_ADD_OPTIONS = [
  { value: 'existing', label: 'Add Attendee' },
  { value: 'new', label: 'Add New Attendee' },
]

export function filterSundayServiceMembers(members, search, selectedFilter) {
  return members.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      selectedFilter === 'All' || member.category === selectedFilter

    return matchesSearch && matchesFilter
  })
}