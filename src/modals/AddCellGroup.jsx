import ModalHeader from '../components/ModalHeader'
import FormField from '../components/FormField'
import FormInput from '../components/FormInput'
import FormSelect from '../components/FormSelect'
import FormAction from '../components/FormAction'
import MeetingSchedule from '../components/MeetingSchedule'
import {
  CELL_GROUP_FREQUENCY_OPTIONS,
  CELL_GROUP_LEADER_OPTIONS,
  useAddCellGroupForm,
} from '../utils/cell-group/AddNewCellGroupUtils'

function AddCellGroup({ onClose, onSubmit }) {
  const { formData, handleChange, handleSubmit } = useAddCellGroupForm({
    onSubmit,
  })

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/40 px-1.5 pt-12 pb-4"
    >
      <div className="flex h-auto w-full max-w-lg flex-col gap-4 rounded-xl bg-white px-4 py-3 shadow-xl">
        <ModalHeader
          title="Add New Cell Group"
          description="Create a new cell group by providing the group details."
          onClose={onClose}
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <FormField id="groupName" label="Cell Group Name" required>
            <FormInput
              id="groupName"
              name="groupName"
              value={formData.groupName}
              onChange={handleChange}
              placeholder="Enter cell group name"
              required
              className="w-full rounded-lg border border-border px-3 py-2 font-inter text-sm outline-none focus:border-bgButton"
            />
          </FormField>

          <FormField id="leaderName" label="Cell Group Leader" required>
            <FormSelect
              id="leaderName"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Select leader"
              options={CELL_GROUP_LEADER_OPTIONS}
              required
            />
          </FormField>

          <FormField id="groupScheduleDate" label="Meeting Schedule" required>
            <MeetingSchedule
              dateId="groupScheduleDate"
              date={formData.scheduleDate}
              frequency={formData.frequency}
              onChange={handleChange}
              frequencyOptions={CELL_GROUP_FREQUENCY_OPTIONS}
            />
          </FormField>

          <FormField id="groupAddress" label="Meeting Location" required>
            <FormInput
              id="groupAddress"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address or meeting location"
              required
              className="w-full rounded-lg border border-border px-3 py-2 text-sm font-inter outline-none focus:border-bgButton"
            />
          </FormField>

          <FormAction
            onCancel={onClose}
            SubmitLabel="Create Cell Group"
          />
        </form>
      </div>
    </div>
  )
}

export default AddCellGroup