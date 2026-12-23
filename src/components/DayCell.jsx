import { EVENT_TYPES } from "../data/CalendarData";

export default function DayCell({ day, eventTypes, isSelected, onClick }) {
  const hasEvents = eventTypes.length > 0;

  const style = isSelected
    ? "bg-[#8A3B0C] text-white"
    : hasEvents
      ? "bg-[#FDEFE4] text-stone-800 hover:bg-[#FADFCB]"
      : "text-stone-800 hover:bg-stone-100";

  return (
    <button
      onClick={onClick}
      className={`flex h-12 w-11 flex-col items-center justify-center gap-1 rounded-xl text-sm ${style}`}
    >
      <span className="leading-none">{day}</span>
      {hasEvents && (
        <span className="flex gap-1">
          {eventTypes.map((type, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${
                isSelected ? "bg-white" : EVENT_TYPES[type].dot
              }`}
            />
          ))}
        </span>
      )}
    </button>
  );
}
