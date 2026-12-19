import { NavLink, useLocation } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useGlobalContext } from "./context";
import { navigation } from "../data";

const Navbar = () => {
  const { openSidebar } = useGlobalContext();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/85 backdrop-blur-xl border-b border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="section-wrap flex items-center justify-between min-h-[72px] md:min-h-[80px]">
        <NavLink
          to="/"
          className="group inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-cloud"
          aria-label="Go to home"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime text-navy-900 text-sm font-bold transition-transform duration-300 group-hover:scale-105">
            R
          </span>
          <span className="hidden sm:inline">
            Rahel <span className="text-cloud-muted">Temesgen</span>
          </span>
        </NavLink>

        <div className="hidden md:flex items-center gap-8">
          {navigation.map((nav) => {
            const isActive = location.pathname === nav.path;
            return (
              <NavLink
                key={nav.name}
                to={nav.path}
                className={`nav-link ${isActive ? "nav-link-active" : ""}`}
              >
                {nav.name}
              </NavLink>
            );
          })}
        </div>

        <button
          aria-label="Open navigation menu"
          onClick={openSidebar}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-cloud-muted transition-all duration-300 hover:text-lime hover:border-lime/40 hover:bg-white/[0.03]"
        >
          <FaBars className="text-lg" />
        </button>
      </nav>
    </header>
  );
};

export default Navbar;

