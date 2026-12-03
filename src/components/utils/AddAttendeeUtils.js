import { useEffect } from 'react'

export const filterAttendees = (attendees, search) => {
  const searchTerm = search.toLowerCase()

  return attendees.filter((member) => 
    [member.name, member.address, member.category].some((value) =>
      value.toLowerCase().includes(searchTerm)
    )
  )
}

export function useAddAttendeeScrollLock(isOpen) {
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])
}