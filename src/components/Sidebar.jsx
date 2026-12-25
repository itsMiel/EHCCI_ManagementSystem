import { NavLink } from "react-router-dom";
import EHCCI_Logo from "../assets/EHCCI_Logo.png";
import { sections } from "../data/sidebarData";

function Sidebar({ open, onClose }) {
  return (
    <>
      <button
        type="button"
        aria-label="Close navigation menu"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        disabled={!open}
        className={`fixed inset-x-0 bottom-0 top-0 z-40 bg-black/40 transition-opacity duration-400 ease-in-out motion-reduce:transition-none md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        id="site-sidebar"
        className={`fixed bottom-0 left-0 top-0 z-50 w-3/4 max-w-72 overflow-y-auto bg-sidebar-background p-2 shadow-sm transition-transform duration-300 ease-in-out motion-reduce:transition-none md:w-64 ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="flex flex-row items-start gap-3 px-3 py-4 mb-6 border-b border-border">
          <img
            src={EHCCI_Logo}
            alt="EHCCI Logo"
            className="rounded-full h-14 w-14 object-cover object-center"
          ></img>

          <div className="flex flex-col gap-1">
            <h2 className="font-black font-manrope text-xl text-slate-700 leading-none">
              EHCCI
            </h2>
            <span className="font-medium font-manrope text-xs text-slate-600 leading-none">
              Church Management System
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-4 py-2">
          {sections.map(({ title, links }) => (
            <div key={title} className="flex flex-col font-manrope">
              <span className="px-3 mb-0.5 text-xs font-semibold text-slate-400 font-manrope">
                {title}
              </span>

              {links.map(({ to, label, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton ${
                      isActive
                        ? "bg-bgButton/70 text-white"
                        : "text-slate-700 hover:bg-bgButton/10"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="bg-icon-bg/30 p-2 rounded-xl">
                        <Icon
                          size={18}
                          strokeWidth={1.75}
                          fill="currentColor"
                          className={
                            isActive ? "text-white" : "text-icon-color"
                          }
                          aria-hidden="true"
                        />
                      </div>
                      {label}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
