import { useRef } from "react";
import Icon from "./Icon";

function DateSelector({ value, onChange, label = "Sunday Service Date" }) {
  const inputRef = useRef(null);

  const formatted = value
    ? new Date(value + "T00:00:00").toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Select a Date";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => inputRef.current?.showPicker()}
        className="flex w-full items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-left"
      >
        <Icon name="calendar" className="text-xl text-icon-color" />

        <div className="flex flex-1 flex-col">
          <span className="text-xs text-slate-500">{label}</span>
          <span className="text-sm font-medium text-slate-800">
            {formatted}
          </span>
        </div>

        <Icon name="chevrondown" className="text-slate-500" />
      </button>

      <input
        ref={inputRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pointer-events-none absolute inset-0 opacity-0"
        tabIndex={-1}
      />
    </div>
  );
}

export default DateSelector;
