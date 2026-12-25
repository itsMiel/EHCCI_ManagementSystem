
import { createMeeting } from '../utils/cell-group/CellGroupUtils'

export const scheduleMeeting = {
  name: "Cell Cell Group",
  meetingDate: "2026-12-12",
  meetingTime: "3:00pm - 5:00pm",
  frequency: "Weekly",
  location: "Pacac, Guimba, Nueva Ecija"
}

// MONTHLY
export const MEMBERS = 7
export const GROUP = ['A', 'B', 'C', 'D', 'E']
export const WEEKS = ['Wk 1 · Dec 5', 'Wk 2 · Dec 12', 'Wk 3 · Dec 19', 'Wk 4 · Dec 26']

export const PRESENT = {
  A: [7, 6, 7, 5],
  B: [6, 5, 7, 6],
  C: [7, 7, 6, 7],
  D: [4, 5, 3, 6],
  E: [5, 6, 6, 4],
}

// YEARLY
export const GROUPS = ['A', 'B', 'C', 'D', 'E']
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const RATE = {
  A: [86, 90, 81, 95, 88, 92, 79, 85, 90, 93, 87, 91],
  B: [78, 82, 85, 80, 76, 84, 88, 83, 79, 86, 90, 84],
  C: [92, 88, 94, 90, 96, 91, 89, 93, 95, 90, 92, 97],
  D: [60, 65, 58, 70, 66, 62, 68, 72, 64, 69, 71, 67],
  E: [74, 70, 78, 72, 80, 76, 71, 75, 79, 73, 77, 82],
}

// CELL GROUPS

export const groupA = {
  id: 1,
  groupName: "Cell Group A",
  name: "John Doe",
  email: "john.doe@example.com",
  address: "Pacac, Guimba, Nueva Ecija",
  role: "Cell Group Leader",
  status: "Active",
  attendance: 7,
  description: "Growing together in Christ",
  meeting: createMeeting("Pacac, Guimba, Nueva Ecija"),
  members: [
    { id: "a-1", name: "Maria Dela Cruz", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "a-2", name: "John Doe", address: "Narvacan 2, Guimba, Nueva Ecija" },
    { id: "a-3", name: "Juan Dela Cruz", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "a-4", name: "Sofia Mendoza", address: "Narvacan 1, Guimba, Nueva Ecija" },
    { id: "a-5", name: "Ana Reyes", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "a-6", name: "Miguel Santos", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "a-7", name: "Liza Ramos", address: "Narvacan 2, Guimba, Nueva Ecija" },
  ],
}

export const groupB = {
  id: 2,
  groupName: "Cell Group B",
  name: "Carlo Garcia",
  email: "carlo.garcia@example.com",
  address: "San Roque, Guimba, Nueva Ecija",
  role: "Cell Group Leader",
  status: "Active",
  attendance: 7,
  description: "Serving our community with faith",
  meeting: createMeeting("San Roque, Guimba, Nueva Ecija"),
  members: [
    { id: "b-1", name: "Carlo Garcia", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "b-2", name: "Elena Cruz", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "b-3", name: "Mark Villanueva", address: "Narvacan 1, Guimba, Nueva Ecija" },
    { id: "b-4", name: "Joyce Flores", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "b-5", name: "Ramon Bautista", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "b-6", name: "Grace Aquino", address: "Narvacan 2, Guimba, Nueva Ecija" },
    { id: "b-7", name: "Noel Castillo", address: "San Roque, Guimba, Nueva Ecija" },
  ],
}

export const groupC = {
  id: 3,
  groupName: "Cell Group C",
  name: "Paolo Mendoza",
  email: "paolo.mendoza@example.com",
  address: "Pacac, Guimba, Nueva Ecija",
  role: "Cell Group Leader",
  status: "Active",
  attendance: 7,
  description: "Building fellowship through prayer",
  meeting: createMeeting("Pacac, Guimba, Nueva Ecija"),
  members: [
    { id: "c-1", name: "Paolo Mendoza", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "c-2", name: "Ruth Navarro", address: "Narvacan 1, Guimba, Nueva Ecija" },
    { id: "c-3", name: "Daniel Reyes", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "c-4", name: "Mila Santos", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "c-5", name: "Eric Ramos", address: "Narvacan 2, Guimba, Nueva Ecija" },
    { id: "c-6", name: "Celia Garcia", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "c-7", name: "Benjie Cruz", address: "Pacac, Guimba, Nueva Ecija" },
  ],
}

export const groupD = {
  id: 4,
  groupName: "Cell Group D",
  name: "Nina Flores",
  email: "nina.flores@example.com",
  address: "Narvacan 1, Guimba, Nueva Ecija",
  role: "Cell Group Leader",
  status: "Active",
  attendance: 7,
  description: "Learning and growing together",
  meeting: createMeeting("Narvacan 1, Guimba, Nueva Ecija"),
  members: [
    { id: "d-1", name: "Nina Flores", address: "Narvacan 1, Guimba, Nueva Ecija" },
    { id: "d-2", name: "Arnel Bautista", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "d-3", name: "Lourdes Aquino", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "d-4", name: "Victor Castillo", address: "Narvacan 2, Guimba, Nueva Ecija" },
    { id: "d-5", name: "Myrna Navarro", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "d-6", name: "Joel Villanueva", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "d-7", name: "Carmen Dela Cruz", address: "Narvacan 1, Guimba, Nueva Ecija" },
  ],
}

export const groupE = {
  id: 5,
  groupName: "Cell Group E",
  name: "Rafael Mercado",
  email: "rafael.mercado@example.com",
  address: "Guimba, Nueva Ecija",
  role: "Cell Group Leader",
  status: "Active",
  attendance: 7,
  description: "Sharing faith and supporting one another",
  meeting: createMeeting("Guimba, Nueva Ecija"),
  members: [
    { id: "e-1", name: "Rafael Mercado", address: "Guimba, Nueva Ecija" },
    { id: "e-2", name: "Bea Santiago", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "e-3", name: "Oscar Lim", address: "Narvacan 1, Guimba, Nueva Ecija" },
    { id: "e-4", name: "Dina Pascual", address: "San Roque, Guimba, Nueva Ecija" },
    { id: "e-5", name: "Edgar Torres", address: "Guimba, Nueva Ecija" },
    { id: "e-6", name: "Lani Mendoza", address: "Pacac, Guimba, Nueva Ecija" },
    { id: "e-7", name: "Marco Valdez", address: "Narvacan 2, Guimba, Nueva Ecija" },
  ],
}

export const cellGroups = [groupA, groupB, groupC, groupD, groupE]
export const members = groupA.members

export const cellGroupOverviewStats = [
  {
    id: 'total-attendance',
    label: 'Total Attendance',
    value: String(
      cellGroups.reduce((total, group) => total + group.attendance, 0)
    ),
  },
  {
    id: 'total-groups',
    label: 'Total Group',
    value: String(cellGroups.length),
  },
]

export const periodInfo = {
  weekly: {
    period: "This Week",
    dateRange: "Dec 14 - 20, 2026",
    meetingLabel: "Saturday Meeting",
    meetingDate: "December 19, 2026",
  },
  monthly: {
    period: "This Month",
    dateRange: "December 1 - 31, 2026",
    meetingLabel: "Total Meetings",
    meetingDate: "4 Saturdays",
  },
  yearly: {
    period: "This Year",
    dateRange: "January - December 2026",
    meetingLabel: "Total Meetings",
    meetingDate: "52 Saturdays",
  },
};
