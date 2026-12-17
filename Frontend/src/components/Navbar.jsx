import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import LogoMark from "./LogoMark";

const sections = [
  { id: "home", to: "/#home", route: "/", label: "Home" },
  { id: "about", to: "/#about", route: "/about", label: "About" },
  { id: "projects", to: "/#projects", route: "/projects", label: "Projects" },
  { id: "services", to: "/#services", route: "/services", label: "Services" },
  { id: "contact", to: "/#contact", route: "/contact", label: "Contact" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const currentSectionId =
    pathname === "/"
      ? activeSection
      : sections.find((s) => s.route === pathname)?.id ?? null;

  const linkClass = (isActive) =>
    `rounded-xl px-3 py-2 text-sm transition-colors ${isActive ? "bg-lime-300/15 text-lime-500" : "text-muted hover:bg-surface hover:text-primary"}`;
  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e, id) => {
    closeMenu();
    if (pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
        setActiveSection(id);
      } else if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <Link onClick={(e) => handleNavClick(e, "home")} to="/#home" className="flex shrink-0 items-center gap-2 text-primary" aria-label="Athul Raj home">
          <span className="grid size-9 place-items-center overflow-hidden rounded-xl bg-lime-300 shadow-[0_5px_18px_rgba(163,230,53,.22)]" aria-hidden="true">
            <LogoMark className="size-7" />
          </span>
          <span className="text-base font-bold tracking-tight">Athul<span className="text-lime-500">.</span></span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {sections.map((section) => (
            <Link
              key={section.id}
              to={section.to}
              onClick={(e) => handleNavClick(e, section.id)}
              className={linkClass(currentSectionId === section.id)}
            >
              {section.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleTheme} className="grid size-10 place-items-center rounded-xl text-primary transition-colors hover:bg-surface" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => setMenuOpen((prev) => !prev)} className="grid size-10 place-items-center rounded-xl text-primary transition-colors hover:bg-surface md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && <nav className="mx-auto grid max-w-6xl gap-1 border-t border-line px-5 py-3 sm:px-8 md:hidden" aria-label="Mobile navigation">
        {sections.map((section) => (
          <Link
            key={section.id}
            to={section.to}
            onClick={(e) => handleNavClick(e, section.id)}
            className={linkClass(currentSectionId === section.id)}
          >
            {section.label}
          </Link>
        ))}
      </nav>}
    </header>
  );
}
