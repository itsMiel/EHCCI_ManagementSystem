import {ChevronRight} from 'lucide-react'

function UpcomingActivitiesHeader({ onAdd, onViewAll }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-slate-700 font-manrope font-semibold text-md">
        Upcoming Activities
      </h2>

      <div className="flex items-center gap-4 text-sm font-manrope">
        <button
        onClick={onAdd}
        className="font-medium text-orange-700"
        >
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
  )
}

export default UpcomingActivitiesHeader