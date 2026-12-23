import { ChevronDown } from "lucide-react";
import { useState, useRef } from "react";
import useDismissibleLayer from "../utils/shared/useDismissibleLayer";

function OverviewDropdown({
  value,
  options,
  onChange,
  getLabel = (option) => option,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useDismissibleLayer({
    active: open,
    ref,
    onDismiss: setOpen,
  });

  return (
    <div ref={ref} className={`relative flex w-fit ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="mt-3 flex items-center justify-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-manrope font-semibold text-slate-800"
      >
        {getLabel(value)}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul className="absolute left-0 top-full z-10 mt-1 min-w-full overflow-hidden rounded-xl bg-white py-1 shadow-lg ring-1 ring-slate-200">
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`w-full whitespace-nowrap px-3 py-1.5 text-left text-xs font-inter ${
                  value === option
                    ? "bg-slate-100 font-semibold text-slate-900"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {getLabel(option)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OverviewDropdown;
