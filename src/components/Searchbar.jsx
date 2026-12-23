import Icon from "./Icon";

function Searchbar({ value, onChange }) {
  return (
    <div className="flex items-center justify-center gap-1 rounded-full bg-slate-200 px-4 py-1.5 transition-shadow duration-200 focus-within:ring-2 focus-within:ring-bgButton/20">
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
        className="w-full bg-transparent px-3 py-1 font-inter text-sm font-normal text-slate-700 outline-none placeholder:text-slate-500"
      />
    </div>
  );
}
export default Searchbar;
