import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getMonthLabel } from '../utils/calendar/CalendarUtils'

function CalendarHeader({ year, month, onPrev, onNext, onToday }) {
  return (
    <div className="flex items-center justify-between">

      <div className="flex items-center gap-2">
        <h2 className="text-slate-600 font-manrope font-semibold text-base">
          Calendar
        </h2>
        <button
          onClick={onToday}
          className="rounded-full bg-orange-100 px-2 py-1 text-xs font-inter font-normal"
        >
          Today
        </button>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button 
          onClick={onPrev}
          aria-label="Previous Month"
          className="border border-border rounded-full bg-transparent p-1"
        >
          <ChevronLeft className="text-slate-700" size={18}/>
        </button>
         
          <span className="text-slate-600 font-manrope font-normal text-xs">
            {getMonthLabel(year, month)}
          </span>

        <button 
          onClick={onNext}
          aria-label="Next Month"
          className="border border-border rounded-full bg-transparent p-1"
        >
          <ChevronRight className="text-slate-700" size={18}/>
        </button>
      </div>
    </div>
  )
}

export default CalendarHeader