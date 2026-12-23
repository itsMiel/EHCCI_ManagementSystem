import { Calendar, ChevronDown } from "lucide-react";

function MeetingSchedule({
  dateId = "scheduleDate",
  date,
  frequency,
  onChange,
  frequencyOptions = [],
}) {
  return (
    <div className="flex items-stretch rounded-xl bg-cards-background shadow-sm px-4 py-3">
      <div className="relative flex flex-1 flex-col">
        <label htmlFor={dateId} className="text-xs text-slate-500 font-inter">
          Date
        </label>

        <input
          id={dateId}
          type="date"
          name="scheduleDate"
          value={date}
          onChange={onChange}
          required
          className="w-full appearance-none bg-transparent pr-7 font-inter text-sm text-slate-900 outline-none [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:opacity-0"
        />
        <Calendar
          className="pointer-events-none absolute bottom-0.5 right-1 size-4 text-slate-700"
          size={16}
        />
      </div>

      <div className="mx-4 w-px bg-slate-300" />

      <div className="relative flex flex-1 flex-col">
        <label
          htmlFor="scheduleFrequency"
          className="text-xs text-slate-500 font-inter"
        >
          Frequency
        </label>

        <select
          id="scheduleFrequency"
          name="frequency"
          value={frequency}
          onChange={onChange}
          required
          className={`w-full appearance-none bg-transparent pr-7 font-inter text-sm outline-none 
            ${frequency === "" ? "text-slate-400" : "text-slate-900"}
          `}
        >
          <option value="" disabled>
            Select frequency
          </option>
          {frequencyOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <ChevronDown
          className="pointer-events-none absolute bottom-0.5 right-1 size-4 text-slate-700"
          size={16}
        />
      </div>
    </div>
  );
}

export default MeetingSchedule;
