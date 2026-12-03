import { Church, Clock3, FileText, HandHeart, UserCog, Users } from 'lucide-react'

export const sections = [
  {
    title: 'Main Menu',
    links: [
      { to: '/dashboard', label: 'Dashboard', Icon: Church },
      { to: '/Reports', label: 'Reports', Icon: FileText },
    ],
  },

  {
    title: 'Services',
    links: [
      { to: '/sunday-service', label: 'Sunday Service', Icon: HandHeart },
      { to: '/prayer-gathering', label: 'Prayer Gathering', Icon: Church },
      { to: '/cell-group', label: 'Cell Group', Icon: Users },
    ],
  },

  {
    title: 'Administration',
    links: [
      { to: '/administration', label: 'User Management', Icon: UserCog },
    ],
  },
]