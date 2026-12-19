import { FaTimes } from "react-icons/fa";
import { NavLink, useLocation } from "react-router-dom";
import { useGlobalContext } from "./context";
import { navigation, contacts } from "../data";
import { useEffect } from "react";

const Sidebar = () => {
  const { closeSidebar } = useGlobalContext();
  const location = useLocation();

  // lock scroll when menu open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[70] md:hidden" role="dialog" aria-modal="true">
      <button
        aria-label="Close navigation menu"
        onClick={closeSidebar}
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
      />

      <aside className="menu-panel-animate absolute right-0 top-0 h-full w-[min(84vw,340px)] bg-navy-800/95 border-l border-white/10 shadow-[-20px_0_60px_rgba(0,0,0,0.45)] backdrop-blur-xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <span className="font-display text-base font-semibold text-cloud">Menu</span>
          <button
            aria-label="Close menu"
            onClick={closeSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-cloud-muted hover:text-lime hover:bg-white/[0.04] transition-all duration-300"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        <nav className="flex flex-col gap-2 px-4 py-6">
          {navigation.map((nav) => {
            const isActive = location.pathname === nav.path;
            return (
              <NavLink
                key={nav.name}
                to={nav.path}
                onClick={closeSidebar}
                className={`flex items-center gap-4 rounded-xl px-4 py-3.5 text-base font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-lime/10 text-lime border border-lime/20"
                    : "text-cloud-muted hover:text-cloud hover:bg-white/[0.04] border border-transparent"
                }`}
              >
                <span className="text-lg">{nav.icon}</span>
                <span>{nav.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto px-6 py-6 border-t border-white/5">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-cloud-dim mb-4">
            Find me on
          </p>
          <div className="flex items-center gap-4">
            {contacts.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.name}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cloud-muted text-lg transition-all duration-300 hover:text-lime hover:border-lime/40 hover:-translate-y-1"
              >
                {c.icon}
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
