import { ChevronDown } from "lucide-react";

function FormSelect({
  icon: Icon,
  placeholder = "Select...",
  options = [],
  value,
  className = "",
  ...props
}) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500 "
          size={16}
        />
      )}

      <select
        value={value}
        className={`w-full appearance-none rounded-xl border border-border bg-white py-2.5 pr-10 font-inter text-sm outline-none focus:border-bgButton
          ${Icon ? "pl-10" : "pl-3"}
          ${value === "" ? "text-slate-400" : "text-slate-900"} 
          ${className}`}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-500"
        size={16}
      />
    </div>
  );
}

export default FormSelect;
