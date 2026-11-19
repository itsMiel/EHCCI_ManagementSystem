import { NavLink } from 'react-router-dom'
import { Church, Clock3, FileText, HandHeart, UserCog, Users } from 'lucide-react'
import EHCCI_Logo from '../assets/EHCCI_Logo.png'

const sections = [
  {
    title: 'Main Menu',
    links: [
      { to: '/dashboard', label: 'Dashboard', Icon: Church },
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
    title: 'Records and History',
    links: [
      { to: '/Reports', label: 'Reports', Icon: FileText },
      { to: '/Attendance History', label: 'Attendance History', Icon: Clock3 },
    ],
  },

  {
    title: 'Administration',
    links: [
      { to: '/User Management', label: 'User Management', Icon: UserCog },
    ],
  },
]

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-x-0 bottom-0 top-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        id="site-sidebar"
        className={`fixed bottom-0 left-0 top-0 z-50 w-64 bg-sidebar-background shadow-sm p-2 transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        <div className="flex flex-row items-start gap-3 px-3 py-4 mb-6 border-b border-border">
          <img
            src={EHCCI_Logo}
            alt="EHCCI Logo"
            className="rounded-full h-14 w-14 object-cover object-center">
          </img>

          <div className="flex flex-col gap-1">
            <h2 className="font-bold text-xl text-slate-700 leading-none">
              EHCCI
            </h2>
            <span className="font-medium text-xs text-slate-600 leading-none">
              Church Management System
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-6 py-2">
          {sections.map(({title, links}) => (
            <div key={title} className="flex flex-col gap-1">  
  
              <span className="px-3 mb-0.5 text-xs font-semibold uppercase  text-slate-400">
                {title}
              </span>

              {links.map(({to, label, Icon}) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={onClose}

                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                      ? 'bg-bgButton/70 text-white'
                      : 'text-gray-700 hover:bg-bgButton/20'
                    }`
                  }
                >

                    <Icon size={18} aria-hidden="true" />
                    {label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
