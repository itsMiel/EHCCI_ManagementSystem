import { useEffect, useState } from 'react'

const INITIAL_FORM_DATA = {
  name: '',
  contact: '',
  address: '',
  category: 'Parent',
}

export function useAttendeeForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA)

  function handleChange(event) {
    setFormData((currentData) => ({
      ...currentData,
      [event.target.name]: event.target.value,
    }))
  }

  function handleTypeChange(category) {
    setFormData((currentData) => ({
      ...currentData,
      category,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(formData)
  }

  function handleCancel() {
    setFormData(INITIAL_FORM_DATA)
    onCancel()
  }

  return {
    formData,
    handleChange,
    handleTypeChange,
    handleSubmit,
    handleCancel,
  }
}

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