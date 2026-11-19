function FilterTab ({options, selected, onSelect}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          onClick={() => onSelect(option)}
          className={`rounded-full flex items-center justify-center px-3 py-1 text-xs font-medium transition-all duration-300 ease-in-out shadow-xs cursor-pointer ${
            selected === option
              ? 'bg-bgButton text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
          {option}
        </button>
      ))}
    </div>
  )
}

export default FilterTab