import { useState } from "react";
import CalendarHeader from "./CalendarHeader";
import Legend from "./Legend";
import CalendarGrid from "./CalendarGrid";
import { EVENTS } from "../data/CalendarData";
import {
  createCalendarNavigationHandlers,
  toDateKey,
} from "../utils/calendar/CalendarUtils";

export default function Calendar() {
  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const [selected, setSelected] = useState(
    toDateKey(today.getFullYear(), today.getMonth(), today.getDate()),
  );
  const { goPrev, goNext, goToday } = createCalendarNavigationHandlers({
    year,
    month,
    today,
    setYear,
    setMonth,
    setSelected,
  });

  return (
    <section className="mt-5 w-full max-w-sm rounded-2xl bg-cards-background p-3 shadow-sm ">
      <CalendarHeader
        year={year}
        month={month}
        onPrev={goPrev}
        onNext={goNext}
        onToday={goToday}
      />
      <Legend />
      <CalendarGrid
        year={year}
        month={month}
        events={EVENTS}
        selected={selected}
        onSelect={setSelected}
      />
    </section>
  );
}
