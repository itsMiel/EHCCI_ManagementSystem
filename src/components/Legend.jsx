import { EVENT_TYPES } from "../data/CalendarData";
import { ATTENDANCE_TYPES, CELLGROUP_TYPES } from "../data/chartLegendData";

const LEGENDS = {
  event: EVENT_TYPES,
  cellgroup: CELLGROUP_TYPES,
  attendance: ATTENDANCE_TYPES,
};

function Legend({ type = "event", className = "mt-4" }) {
  const items = LEGENDS[type];

  return (
    <ul className={`${className} flex items-center flex-row gap-3`}>
      {Object.entries(items).map(([key, { label, dot }]) => (
        <li
          key={key}
          className="flex items-center gap-1.5 font-manrope font-normal text-slate-600 text-xs"
        >
          <span className={`h-2 w-2 rounded-full ${dot}`} />
          {label}
        </li>
      ))}
    </ul>
  );
}

export default Legend;
