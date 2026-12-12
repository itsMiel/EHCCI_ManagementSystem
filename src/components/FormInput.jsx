function FormInput({ icon: Icon, className = '', ...props }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500"
          size={16}
        />
      )}
      <input
        className={`w-full rounded-xl border border-border bg-white px-3 py-2.5 font-inter text-sm outline-none focus:border-bgButton ${
          Icon ? 'pl-10' : ''
        } ${className}`}
        {...props}
      />
    </div>
  )
}

export default FormInput