export const SUNDAY_DAILY = [
  { label: 'Sun', Kid: 0, Youth: 0, Parent: 0 },
  { label: 'Mon', Kid: 0, Youth: 0, Parent: 0 },
  { label: 'Tue', Kid: 0, Youth: 0, Parent: 0 },
  { label: 'Wed', Kid: 0, Youth: 0, Parent: 0 },
  { label: 'Thu', Kid: 0, Youth: 0, Parent: 0 },
  { label: 'Fri', Kid: 0, Youth: 0, Parent: 0 },
  { label: 'Sat', Kid: 0, Youth: 0, Parent: 0 },
]

export const SUNDAY_WEEKLY = [
  { label: 'Wk 1', Kid: 25, Youth: 40, Parent: 55 },
  { label: 'Wk 2', Kid: 28, Youth: 38, Parent: 60 },
  { label: 'Wk 3', Kid: 22, Youth: 42, Parent: 52 },
  { label: 'Wk 4', Kid: 30, Youth: 45, Parent: 58 },
]

export const SUNDAY_MONTHLY = [
  { label: 'Jan', Kid: 98, Youth: 160, Parent: 220 },
  { label: 'Feb', Kid: 104, Youth: 165, Parent: 228 },
  { label: 'Mar', Kid: 100, Youth: 158, Parent: 215 },
  { label: 'Apr', Kid: 110, Youth: 172, Parent: 235 },
  { label: 'May', Kid: 106, Youth: 168, Parent: 230 },
  { label: 'Jun', Kid: 112, Youth: 175, Parent: 240 },
  { label: 'Jul', Kid: 108, Youth: 170, Parent: 232 },
  { label: 'Aug', Kid: 115, Youth: 180, Parent: 245 },
  { label: 'Sep', Kid: 111, Youth: 176, Parent: 238 },
  { label: 'Oct', Kid: 118, Youth: 182, Parent: 248 },
  { label: 'Nov', Kid: 114, Youth: 178, Parent: 242 },
  { label: 'Dec', Kid: 120, Youth: 185, Parent: 250 },
]

export const SUNDAY_DATA = {
  weekly: SUNDAY_DAILY,
  monthly: SUNDAY_WEEKLY,
  yearly: SUNDAY_MONTHLY,
}

export const PRAYER_DAILY = [
  { label: 'Sun', attendance: 0 },
  { label: 'Mon', attendance: 0 },
  { label: 'Tue', attendance: 0 },
  { label: 'Wed', attendance: 0 },
  { label: 'Thu', attendance: 0 },
  { label: 'Fri', attendance: 0 },
  { label: 'Sat', attendance: 0 },
]

export const PRAYER_WEEKLY = [
  { label: 'Wk 1', attendance: 45 },
  { label: 'Wk 2', attendance: 49 },
  { label: 'Wk 3', attendance: 43 },
  { label: 'Wk 4', attendance: 51 },
]

export const PRAYER_MONTHLY = [
  { label: 'Jan', attendance: 180 },
  { label: 'Feb', attendance: 185 },
  { label: 'Mar', attendance: 177 },
  { label: 'Apr', attendance: 197 },
  { label: 'May', attendance: 188 },
  { label: 'Jun', attendance: 204 },
  { label: 'Jul', attendance: 193 },
  { label: 'Aug', attendance: 210 },
  { label: 'Sep', attendance: 200 },
  { label: 'Oct', attendance: 215 },
  { label: 'Nov', attendance: 207 },
  { label: 'Dec', attendance: 223 },
]

export const PRAYER_DATA = {
  weekly: PRAYER_DAILY,
  monthly: PRAYER_WEEKLY,
  yearly: PRAYER_MONTHLY,
}

export const attendancePeriodInfo = {
  weekly: {
    period: "This Week",
    dateRange: "Dec 21 - 27, 2026",
    meetingLabel: "Sunday Service",
    meetingDate: "December 27, 2026",
  },

  monthly: {
    period: "This Month",
    dateRange: "December 1 - 31, 2026",
    meetingLabel: "Sunday Services",
    meetingDate: "4 Sundays",
  },

  yearly: {
    period: "This Year",
    dateRange: "January - December 2026",
    meetingLabel: "Sunday Services",
    meetingDate: "52 Sundays",
  },
};
