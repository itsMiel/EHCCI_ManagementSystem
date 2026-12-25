import { ChevronRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

function UpcomingActivitiesHeader({ onAdd, onViewAll }) {
  return (
    <div className="flex items-center ml-auto">
      <div className="flex items-center gap-4 text-sm font-manrope">
        <button onClick={onAdd} className="font-medium text-orange-700">
          + Add Event
        </button>

        <button
          onClick={onViewAll}
          className="flex items-center text-slate-500 font-medium"
        >
          View all
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default UpcomingActivitiesHeader;
