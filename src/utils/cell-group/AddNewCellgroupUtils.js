import { useState } from 'react'
import { accounts } from '../../data/accountData'

export const CELL_GROUP_LEADER_OPTIONS = [
  ...new Set(
    accounts.filter(
      (account) => account.role === 'Leader' && account.status === 'Active'
    ).map((account) => account.name)
  ),
].map((name) => ({ value: name, label: name }))

export const CELL_GROUP_FREQUENCY_OPTIONS = [
  { value: 'Weekly', label: 'Weekly' },
  { value: 'Biweekly', label: 'Biweekly' },
  { value: 'Monthly', label: 'Monthly' },
]

const INITIAL_FORM_DATA = {
  groupName: '',
  name: '',
  address: '',
  scheduleDate: '',
  frequency: '',
}

export function useAddCellGroupForm({ onSubmit }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA)

  function handleChange(event) {
    setFormData((currentData) => ({
      ...currentData,
      [event.target.name]: event.target.value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({
      ...formData,
      role: 'Cell Group Leader',
    })
  }

  return { formData, handleChange, handleSubmit }
}