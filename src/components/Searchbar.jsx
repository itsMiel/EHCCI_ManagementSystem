import Icon from './Icon'

function Searchbar({ value, onChange }) {
  return (
    <div className="flex items-center justify-center gap-1 rounded-full bg-slate-200 px-4 py-1.5">
      <Icon
        name="search"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-slate-500"
      />

      <input 
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name..."
        className="w-full bg-transparent font-inter font-normal text-sm text-slate-700 outline-none placeholder:text-slate-400 px-3 py-1"/>
    </div>
  )
}
export default Searchbar