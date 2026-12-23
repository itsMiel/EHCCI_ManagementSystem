function FormField({ id, label, required = false, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="text-slate-700 font-manrope text-sm font-semibold leading-snug"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-red-500">
            *
          </span>
        )}
      </label>

      {children}
      {error && (
        <p className="font-inter text-xs leading-relaxed text-red-500">
          {error}
        </p>
      )}
      {hint && (
        <p className="font-inter text-xs leading-relaxed text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}

export default FormField;
