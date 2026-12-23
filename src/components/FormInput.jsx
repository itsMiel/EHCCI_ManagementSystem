function FormInput({ icon: Icon, className = "", ...props }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500"
          size={16}
        />
      )}
      <input
        className={`w-full rounded-xl border border-border bg-white px-3 py-2.5 font-inter text-sm text-slate-700 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-400 focus:border-bgButton focus-visible:ring-2 focus-visible:ring-bgButton/20 ${
          Icon ? "pl-10" : ""
        } ${className}`}
        {...props}
      />
    </div>
  );
}

export default FormInput;
