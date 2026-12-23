const pad = (n) => String(n).padStart(2, "0");

export function createCalendarNavigationHandlers({
  year,
  month,
  today,
  setYear,
  setMonth,
  setSelected,
}) {
  return {
    goPrev() {
      if (month === 0) {
        setMonth(11);
        setYear(year - 1);
      } else {
        setMonth(month - 1);
      }
    },
    goNext() {
      if (month === 11) {
        setMonth(0);
        setYear(year + 1);
      } else {
        setMonth(month + 1);
      }
    },
    goToday() {
      setYear(today.getFullYear());
      setMonth(today.getMonth());
      setSelected(
        toDateKey(today.getFullYear(), today.getMonth(), today.getDate()),
      );
    },
  };
}

export const toDateKey = (year, month, day) =>
  `${year}-${pad(month + 1)}-${pad(day)}`;

export const getMonthLabel = (year, month) =>
  new Date(year, month, 1).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });

export const getFirstDayOffset = (year, month) =>
  new Date(year, month, 1).getDay();

export const getDaysInMonth = (year, month) =>
  new Date(year, month + 1, 0).getDate();

export const getEventsForDate = (events, dateKey) =>
  events.filter((e) => e.date === dateKey).map((e) => e.type);
