export const CELL_GROUP_FILTER_OPTIONS = ['All', 'Leader', 'Member']

export const CELL_GROUP_ADD_OPTIONS = [
  { value: 'existing', label: 'Add CellGroup' },
]

export function getDisplayedCellGroupMembers(members, showAllMembers) {
  return showAllMembers ? members : members.slice(0, 2)
}

export function createViewCellGroupHandlers(setShowAllMembers) {
  return {
    handleToggleMembers: () =>
      setShowAllMembers((showAll) => !showAll),
  }
}

export function filterCellGroupMembers(groups, search, selectedFilter) {
  const query = search.trim().toLowerCase()

  return groups.filter((group) => {
    const matchesSearch = `${group.groupName || ''} ${group.name} ${group.address} ${group.role}`
      .toLowerCase()
      .includes(query)
    const matchesFilter =
      selectedFilter === 'All' ||
      group.role.toLowerCase().includes(selectedFilter.toLowerCase())

    return matchesSearch && matchesFilter
  })
}
