const pad = (n) => String(n).padStart(2, "0");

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
