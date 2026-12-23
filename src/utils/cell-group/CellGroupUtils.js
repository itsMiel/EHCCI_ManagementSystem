export function createMeeting(schedule, location) {
  return { ...schedule, location }
}

export function createCellGroupHandlers(setGroups, setActiveAddModal) {
  return {
    handleAddCellGroup: (newGroup) => {
      setGroups((currentGroups) => {
        const nextId =
          currentGroups.reduce(
            (highestId, group) => Math.max(highestId, group.id),
            0
          ) + 1

        return [...currentGroups, { ...newGroup, id: nextId }]
      })
      setActiveAddModal(null)
    },
    handleOpenAddCellGroup: () => setActiveAddModal('add-cell-group'),
    handleOpenViewCellGroup: () => setActiveAddModal('view'),
    handleCloseCellGroupModal: () => setActiveAddModal(null),
  }
}