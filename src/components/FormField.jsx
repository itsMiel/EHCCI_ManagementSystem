function FormField({ id, label, required = false, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-slate-500 font-manrope font-semibold text-sm">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-red-500">
            *
          </span>
        )}
      </label>

      {children}
      {error && <p className="text-xs text-red-500 font-inter">{error}</p>}
      {hint && <p className="text-xs text-slate-500 font-inter">{hint}</p>}
    </div>
  )
}

export default FormField