import { useState } from 'react'
import Searchbar from '../components/Searchbar'
import ModalHeader from '../components/ModalHeader'
import { members } from '../data/members'
import AttendeeSelectionList from '../components/AttendeeSelectionList'
import AttendeeForm from '../components/AttendeeForm'
import {
  filterAttendees,
  useAddAttendeeScrollLock,
} from '../utils/attendee/AddAttendeeUtils'

function AddAttendee({ isOpen, onClose, onSubmit}) { 
  const [search, setSearch] = useState('')
  const filteredAttendees = search.trim()
    ? filterAttendees(members, search)
    : []
  useAddAttendeeScrollLock(isOpen)

  if (!isOpen) return null

  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/40 px-1.5 pt-12 pb-4">
      <div className="flex h-auto w-full max-w-lg flex-col gap-4 rounded-xl bg-white px-4 py-3 shadow-xl">
        
        <ModalHeader
          title="Add Attendee"
          description="Add an attendee by providing their basic information below."
          onClose={onClose}
        />

        <div className="flex flex-col items-start gap-2">
          <h2 className="text-base font-semibold text-slate-800 font-manrope">Search Existing Attendee</h2>
          
          <div className="w-full p-1.5">
            <Searchbar value={search} onChange={setSearch} showFilter={false} />
          </div>
        </div>

        <AttendeeSelectionList
          attendees={filteredAttendees}
          hasSearch={Boolean(search.trim())}
        />

        <div className="-mt-2 mx-1.5 flex items-center px-1">
          <p className="text-xs text-slate-500 font-inter font-base">
            Select a person to fill the form or continue below to add an attendee.
          </p>
        </div>

        <div className="w-full mt-1">
          <AttendeeForm onSubmit={onSubmit} onCancel={onClose} />
        </div>
      </div>
    </div>
  )
}
export default AddAttendee