import DayCell from "./DayCell";
import {
  toDateKey,
  getFirstDayOffset,
  getDaysInMonth,
  getEventsForDate,
} from "../utils/calendar/CalendarUtils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarGrid({
  year,
  month,
  events,
  selected,
  onSelect,
}) {
  const blanks = Array.from({ length: getFirstDayOffset(year, month) });
  const days = Array.from(
    { length: getDaysInMonth(year, month) },
    (_, i) => i + 1,
  );

  return (
    <div className="mt-4 grid grid-cols-7 justify-items-center gap-y-2">
      {WEEKDAYS.map((d) => (
        <span key={d} className="text-sm text-stone-800">
          {d}
        </span>
      ))}

      {blanks.map((_, i) => (
        <span key={`blank-${i}`} />
      ))}

      {days.map((day) => {
        const dateKey = toDateKey(year, month, day);
        return (
          <DayCell
            key={dateKey}
            day={day}
            eventTypes={getEventsForDate(events, dateKey)}
            isSelected={dateKey === selected}
            onClick={() => onSelect(dateKey)}
          />
        );
      })}
    </div>
  );
}
