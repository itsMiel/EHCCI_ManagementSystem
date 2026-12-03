import { useState } from 'react'
import AttendeeType from './AttendeeType'

const INITIAL_FORM_DATA = {
  name: '',
  contact: '',
  address: '',
  category: 'Parent',
}

function AttendeeForm({ onSubmit, onCancel }) {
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

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3">
      <h2 className="text-sm -mb-1 font-semibold text-slate-700 font-manrope">Personal Information</h2>
      <div className="mx-1.5 flex flex-col gap-1">
        <label htmlFor="name" className="text-xs font-semibold text-slate-400 font-manrope">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter Full Name"
          required
          className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none font-inter font-normal"
        />
      </div>

      <div className="mx-1.5 flex flex-col gap-1">
        <label htmlFor="contact" className="text-xs font-semibold text-slate-400 font-manrope">
          Contact Number / Optional
        </label>
        <input
          id="contact"
          type="text"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          placeholder="Enter Contact Number"
          className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none font-inter font-normal"
        />
      </div>

      <div className="mx-1.5 flex flex-col gap-1">
        <label htmlFor="address" className="text-xs font-semibold text-slate-400 font-manrope">
          Address
        </label>
        <input
          id="address"
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter Address"
          className="w-full rounded-lg mb-1 border border-border px-3 py-2 text-sm outline-none font-inter font-normal"
        />
      </div>

      <AttendeeType
        value={formData.category}
        onChange={handleTypeChange}
      />

      <div className="flex justify-end gap-2 mt-5">
        <button
          type="button"
          onClick={handleCancel}
          className="rounded-lg border border-border px-4 py-2 text-sm text-slate-600 transition-all duration-200 hover:border-bgButton/40 hover:bg-bgButton/10 hover:text-bgButton cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-bgButton px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:brightness-90 cursor-pointer"
        >
          Add Attendee
        </button>
      </div>
    </form>
  )
}

export default AttendeeForm