import { useState } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarLegend from "./CalendarLegend";
import CalendarGrid from "./CalendarGrid";
import { EVENTS } from "../data/CalendarData";
import { toDateKey } from "../utils/calendar/CalendarUtils";

export default function Calendar() {
  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth()); 

  const [selected, setSelected] = useState(
    toDateKey(today.getFullYear(), today.getMonth(), today.getDate())
  );

  const goPrev = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const goNext = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const goToday = () => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
    setSelected(
      toDateKey(today.getFullYear(), today.getMonth(), today.getDate())
    );
  };

  return (
    <section className="mt-5 w-full max-w-sm rounded-2xl bg-cards-background p-3 shadow-sm ">
      <CalendarHeader
        year={year}
        month={month}
        onPrev={goPrev}
        onNext={goNext}
        onToday={goToday}
      />
      <CalendarLegend />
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