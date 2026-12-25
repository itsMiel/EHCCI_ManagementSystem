function FilterTab({ options, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-1">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          onClick={() => onSelect(option)}
          className={`flex cursor-pointer items-center justify-center rounded-full px-3 py-1.5 text-xs font-manrope font-bold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton ${
            selected === option
              ? "bg-bgButton/10 text-textColor"
              : "bg-slate-100 text-slate-700 hover:bg-slate-300"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterTab;
