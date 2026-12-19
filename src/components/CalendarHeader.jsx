import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getMonthLabel } from '../utils/calendar/CalendarUtils'

function CalendarHeader({ year, month, onPrev, onNext, onToday }) {
  return (
    <div className="flex items-center justify-between">

      <div className="flex items-center gap-2">
        <h2 className="text-slate-900 font-manrope font-semibold text-base">
          Calendar
        </h2>
        <button
          onClick={onToday}
          className="rounded-full bg-orange-100 px-2 py-1 text-xs font-normal transition-colors duration-200 hover:bg-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton font-inter"
        >
          Today
        </button>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button 
          onClick={onPrev}
          aria-label="Previous Month"
          className="rounded-full border border-border bg-transparent p-1 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
        >
          <ChevronLeft className="text-slate-700" size={18}/>
        </button>
         
          <span className="text-slate-600 font-manrope font-normal text-xs">
            {getMonthLabel(year, month)}
          </span>

        <button 
          onClick={onNext}
          aria-label="Next Month"
          className="rounded-full border border-border bg-transparent p-1 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
        >
          <ChevronRight className="text-slate-700" size={18}/>
        </button>
      </div>
    </div>
  )
}

export default CalendarHeader