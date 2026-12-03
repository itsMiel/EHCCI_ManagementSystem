import Icon from './Icon'
import Profile_Avatar from '../assets/Profile_Avatar.png'

function Header({ onMenuClick, sidebarOpen }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex h-16 w-full bg-header-background border-b border-border px-2 py-3">
      <div className="w-full flex items-center justify-between">

        <div>
          <button
            type="button"
            aria-label="Toggle sidebar"
            aria-controls="site-sidebar"
            aria-expanded={sidebarOpen}
            onClick={onMenuClick}
            className="relative flex h-12 w-12 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 cursor-pointer">

              <Icon name="bars" aria-hidden="true" className="h-6 w-6 shrink-0" />
          </button>
        </div>

        <div className="flex items-center gap-6 sm:gap-5">
          <div className="relative after:absolute after:-right-3 after:top-1/2 after:h-6 after:w-px after:-translate-y-1/2 after:bg-slate-300">
            {/*Notification*/}
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-7 w-7 items-center justify-center rounded-full transition text-slate-700 hover:bg-slate-100 cursor-pointer">

              <Icon name="bell" className="text-lg"/>
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
          </div>

            {/*User Profile*/}
            <button
              type="button"
              className="flex items-center gap-2">

                <span className="h-7 w-7 overflow-hidden rounded-full">
                  <img
                    src={Profile_Avatar}
                    alt="User profile"
                    className="h-full w-full scale-[1.2] object-cover"
                  />
                </span>

                <div className="flex flex-col text-left">
                  <span className="leading-tight text-sm font-semibold text-slate-700">
                    Pastor
                  </span>
                  <span className="leading-tight text-xs font-normal text-slate-400">
                    Erwin
                  </span>
                </div>

                <Icon name="chevrondown"className="ml-1 text-sm text-slate-600" />
            </button>
        </div>
      </div>
    </header>
  )
}

export default Header