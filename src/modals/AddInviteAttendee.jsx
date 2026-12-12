  import ModalHeader from '../components/ModalHeader'
  import AttendeeForm from '../components/AttendeeForm'
import { useAddInviteAttendeeScrollLock } from '../utils/attendee/AddInviteAttendeeUtils'

  function AddInviteAttendee({ isOpen, onClose, onSubmit }) {
    useAddInviteAttendeeScrollLock(isOpen)

    if (!isOpen) return null
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/40 px-1.5 pt-12 pb-4">
        <div className="flex h-auto w-full max-w-lg flex-col gap-4 rounded-xl bg-white px-4 py-3 shadow-xl">
          
          <ModalHeader
            title="Add Invite Attendee"
            description="Add a new attendee by providing their basic information below."
            onClose={onClose}
          />

          <div className="w-full mt-1">
            <AttendeeForm onSubmit={onSubmit} onCancel={onClose}/>
          </div>
        </div>
      </div>
    )
  }
  export default AddInviteAttendee