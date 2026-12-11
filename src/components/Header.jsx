import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { useScrolled } from "../hooks/useScrolled.js";
import "../styles/chrome.css";

const navItems = [
  { to: "/", key: "home" },
  { to: "/treatments", key: "treatments" },
  { to: "/about", key: "about" },
  { to: "/reviews", key: "reviews" },
  { to: "/contact", key: "contact" },
];

export default function Header() {
  const { t, isAr, toggle } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const scrolled = useScrolled(20);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={"header" + (scrolled ? " header--solid" : "")}>
      <div className="container header__bar">
        <Link to="/" className="header__brand">
          <span className="header__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3.5c3.4 4.1 5.7 7 5.7 9.6a5.7 5.7 0 0 1-11.4 0c0-2.6 2.3-5.5 5.7-9.6z" />
              <path d="M9.4 13.6a2.7 2.7 0 0 0 2.4 2.6" />
            </svg>
          </span>
          <span className="header__name">
            <b>{t.common.brand}</b>
            <small>{t.common.suffix}</small>
          </span>
        </Link>

        <nav className="header__nav" aria-label={t.common.menu}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className="header__link">
              {t.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="header__tools">
          <button type="button" className="header__icon" onClick={toggle} aria-label={t.common.langLabel}>
            {isAr ? "EN" : "ع"}
          </button>
          <button
            type="button"
            className="header__icon"
            onClick={toggleTheme}
            aria-label={isDark ? t.common.themeToLight : t.common.themeToDark}
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.1" />
                <path d="M12 3.4v1.5M12 19.1v1.5M3.4 12h1.5M19.1 12h1.5M6 6l1 1M17 17l1 1M18 6l-1 1M7 17l-1 1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.4 14.6A8.5 8.5 0 1 1 9.4 3.6a6.9 6.9 0 0 0 11 11Z" />
              </svg>
            )}
          </button>
          <Link to="/contact" className="btn btn--solid header__book">
            {t.common.book}
          </Link>
          <button
            type="button"
            className="header__burger"
            aria-expanded={open}
            aria-controls="header-panel"
            aria-label={t.common.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h16M4 12h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="header__panel" id="header-panel" hidden={!open}>
        <ul>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === "/"} className="header__link">
                {t.nav[item.key]}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn btn--solid">
          {t.common.book}
        </Link>
      </div>
    </header>
  );
}
