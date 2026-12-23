import Icon from "./Icon";
import Profile_Avatar from "../assets/Profile_Avatar.png";
import useIsScrolled from "../utils/shared/useIsScrolled";

function Header({ onMenuClick, sidebarOpen }) {
  const isScrolled = useIsScrolled();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 flex h-15 w-full items-center bg-header-background px-2 transition-shadow duration-300 ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="flex w-full items-center justify-between">
        <button
          type="button"
          aria-label="Toggle sidebar"
          aria-controls="site-sidebar"
          aria-expanded={sidebarOpen}
          onClick={onMenuClick}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
        >
          <Icon name="bars" aria-hidden="true" className="text-2xl" />
        </button>

        <div className="flex items-center gap-3">
          {/* Notification */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-700 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
          >
            <Icon name="bell" aria-hidden="true" className="text-xl" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {/* Divider */}
          <span aria-hidden="true" className="h-6 w-px bg-slate-300" />

          {/* User Profile */}
          <button
            type="button"
            className="flex h-10 cursor-pointer items-center gap-2 rounded-lg px-1 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
          >
            <span className="size-8 shrink-0 overflow-hidden rounded-full">
              <img
                src={Profile_Avatar}
                alt="User profile"
                className="h-full w-full scale-[1.2] object-cover"
              />
            </span>

            <span className="flex flex-col text-left leading-tight">
              <span className="text-sm font-semibold text-slate-700">
                Pastor
              </span>
              <span className="text-xs text-slate-400">Erwin</span>
            </span>

            <Icon
              name="chevrondown"
              aria-hidden="true"
              className="text-sm text-slate-600"
            />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
