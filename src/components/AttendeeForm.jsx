import AttendeeType from "./AttendeeType";
import FormField from "./FormField";
import FormInput from "./FormInput";
import FormAction from "./FormAction";
import { useAttendeeForm } from "../utils/attendee/AddAttendeeUtils";

function AttendeeForm({ onSubmit, onCancel }) {
  const {
    formData,
    handleChange,
    handleTypeChange,
    handleSubmit,
    handleCancel,
  } = useAttendeeForm({ onSubmit, onCancel });

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3">
      <h2 className="text-base -mb-1 font-semibold text-slate-800 font-manrope">
        Personal Information
      </h2>
      <div className="mx-1.5 flex flex-col gap-1">
        <FormField id="name" label="Full Name" required>
          <FormInput
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Full Name"
            required
          />
        </FormField>
      </div>

      <div className="mx-1.5 flex flex-col gap-1">
        <FormField id="contact" label="Contact Number (Optional)" required>
          <FormInput
            id="contact"
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Enter Contact Number"
          />
        </FormField>
      </div>

      <div className="mx-1.5 flex flex-col gap-1">
        <FormField id="address" label="Address" required>
          <FormInput
            id="address"
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter Address"
            className="mb-1"
          />
        </FormField>
      </div>

      <AttendeeType value={formData.category} onChange={handleTypeChange} />

      <FormAction onCancel={handleCancel} SubmitLabel="Add Attendee" />
    </form>
  );
}

export default AttendeeForm;
