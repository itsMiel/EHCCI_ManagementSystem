import { sidebarIcons } from './sidebarData'

//Sunday Service
export const sundayService = {
  total: {  
    icon: 'users',        
    label: 'Total Attendance',
    value: '0'
  },

  stats: [
    {
      id: 1,            
      label: 'Parent',
      value: '0'
    },

    {
      id: 2,
      label: 'Youth',
      value: '0'    
    },

    {
      id: 3,
      label: 'Kid',
      value: '0'
    },
  ],
}

//Prayer Gathering
export const prayerGathering = {
  total: {
    icon: 'users',
    label: 'Total Attendance',
    value: '0'
  },

  stats: [
    {
      id: 1,
      label: 'Leader',
      value: '0'
    },

    {
      id: 2,
      label: 'Invites',
      value: '0'
    }
  ],
}

//Cell Group
export const cellGroup = {
  total: {
    icon: 'users',
    label: 'Total Group',
    value: '0'
  },

  stats: [
    {
      id: 1,
      label: 'Leader',
      value: '0'
    },

    {
      id: 2,
      label: 'Total Members',
      value: '0'
    },
  ],
}

//Administration
export const administration = {
  total: {
    icon: 'users',
    label: 'Total Accounts',
    value: '0'
  },

  stats: [
    {
      id: 1,
      label: 'Pastor',
      value: '0'
    },

    {
      id: 2,
      label: 'Leader',
      value: '0'
    },

    {
      id: 3,
      label: 'Pending',
      value: '0'
    }
  ]
}

//Admin Dashboard
export const dashboard = [
  { id: 'sunday',         title: 'Sunday Service',      Icon: sidebarIcons.sundayService,      latestDate: 'Nov 20, 2026',     ...sundayService },
  { id: 'prayer',         title: 'Prayer Gathering',    Icon: sidebarIcons.prayerGathering,    latestDate: 'Nov 20, 2026',     ...prayerGathering},
  { id: 'cell' ,          title: 'Cell Group',          Icon: sidebarIcons.cellGroup,           latestDate: 'Nov 20, 2026',     ...cellGroup},
  { id: 'administration', title: 'Administration',      Icon: sidebarIcons.administration,     latestDate: 'Nov 20, 2026',     ...administration},
]