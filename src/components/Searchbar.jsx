import { Search } from "lucide-react";

function Searchbar({ value, onChange }) {
  return (
    <div className="w-80 mx-auto bg-slate-200 rounded-full px-3 py-2">
      <div className="flex items-center justify-start gap-2">
        <Search size={20} className="text-slate-500"/>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by name..."
          className="w-full text-xs font-manrope font-medium text-slate-700 outline-none"
        >
        </input>
      </div>
    </div>
  );
}
export default Searchbar;
