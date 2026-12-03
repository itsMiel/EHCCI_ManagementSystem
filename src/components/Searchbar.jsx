import Icon from './Icon'

function Searchbar({ value, onChange, showFilter = true }) {
  return (
    <div className="flex items-center gap-1 border border-border rounded-full bg-bgColor px-2.5 py-1">
      <Icon
        name="search"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-slate-500"
      />

      <input 
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name"
        className="w-full bg-transparent font-inter font-normal text-sm text-slate-700 outline-none placeholder:text-slate-400 px-3 py-1"/>

      {showFilter && (
        <button type="button" aria-label="Filter">
          <Icon name="filter" className="h-4 w-4 text-slate-500" />
        </button>
      )}
    </div>
  )
}
export default Searchbar