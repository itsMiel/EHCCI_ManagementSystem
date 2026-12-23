function FilterTab({ options, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          onClick={() => onSelect(option)}
          className={`flex cursor-pointer items-center justify-center rounded-full px-3 py-1 text-xs font-medium shadow-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton ${
            selected === option
              ? "bg-bgButton text-white"
              : "bg-slate-200 text-slate-700 hover:bg-slate-300"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterTab;
