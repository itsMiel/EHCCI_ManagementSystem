import {
  Church,
  FileText,
  HandHeart,
  LayoutDashboard,
  UserCog,
  Users,
} from 'lucide-react'

export const sidebarIcons = {
  dashboard: LayoutDashboard,
  reports: FileText,
  sundayService: Church,
  prayerGathering: HandHeart,
  cellGroup: Users,
  administration: UserCog,
}

export const sections = [
  {
    title: 'Main Menu',
    links: [
      { to: '/dashboard', label: 'Dashboard', Icon: sidebarIcons.dashboard },
      { to: '/Reports', label: 'Reports', Icon: sidebarIcons.reports },
    ],
  },

  {
    title: 'Services',
    links: [
      { to: '/sunday-service', label: 'Sunday Service', Icon: sidebarIcons.sundayService },
      { to: '/prayer-gathering', label: 'Prayer Gathering', Icon: sidebarIcons.prayerGathering },
      { to: '/cell-group', label: 'Cell Group', Icon: sidebarIcons.cellGroup },
    ],
  },

  {
    title: 'Administration',
    links: [
      { to: '/administration', label: 'User Management', Icon: sidebarIcons.administration },
    ],
  },
]