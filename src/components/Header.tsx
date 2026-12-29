import { useState } from 'react';
import { ROUTES, RoutePath, routeToHash } from '../utils/router';

interface HeaderProps {
  route: RoutePath;
  theme: 'light' | 'dark';
  totalQty: number;
  onNavigate: (path: RoutePath) => void;
  onToggleTheme: () => void;
  onOpenBag: () => void;
}

export function Header({
  route,
  theme,
  totalQty,
  onNavigate,
  onToggleTheme,
  onOpenBag,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="site-header" id="site-header">
      <div className="container header-inner">
        <a
          href={routeToHash('/')}
          className="brand-lockup"
          aria-label="Alex Shito Home"
          onClick={(e) => handleLinkClick(e, '/')}
        >
          <svg
            className="brand-mark"
            width="20"
            height="20"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 4C20.5 10.2 24 14.5 24 19.2C24 24.1 20.4 28 16 28C11.6 28 8 24.1 8 19.2C8 14.5 11.5 10.2 16 4Z"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M16 14.5C17.8 16.9 19 18.7 19 20.5C19 22.4 17.6 24 16 24C14.4 24 13 22.4 13 20.5C13 18.7 14.2 16.9 16 14.5Z"
              fill="currentColor"
            />
          </svg>
          <span className="brand-wordmark">Alex Shito</span>
        </a>

        <nav className="header-nav" aria-label="Primary">
          {ROUTES.map((item) => (
            <a
              key={item.path}
              href={routeToHash(item.path)}
              className={`nav-link${route === item.path ? ' is-active' : ''}`}
              aria-current={route === item.path ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn theme-toggle"
            id="theme-toggle"
            aria-label="Toggle color theme"
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            onClick={onToggleTheme}
          >
            <svg
              id="theme-icon-sun"
              width="19"
              height="19"
              viewBox="0 0 256 256"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="128" cy="128" r="56" stroke="currentColor" strokeWidth="18" />
              <line x1="128" y1="24" x2="128" y2="44" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <line x1="128" y1="212" x2="128" y2="232" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <line x1="24" y1="128" x2="44" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <line x1="212" y1="128" x2="232" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <line x1="54" y1="54" x2="68" y2="68" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <line x1="188" y1="188" x2="202" y2="202" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <line x1="54" y1="202" x2="68" y2="188" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <line x1="188" y1="68" x2="202" y2="54" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
            </svg>
            <svg
              id="theme-icon-moon"
              width="19"
              height="19"
              viewBox="0 0 256 256"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M210.69 158.18A96.78 96.78 0 0 1 192 160 96.11 96.11 0 0 1 96 64a96.78 96.78 0 0 1 1.82-18.69A96.04 96.04 0 1 0 210.69 158.18Z"
                stroke="currentColor"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="icon-btn bag-trigger"
            id="bag-trigger"
            aria-label={`Open order bag (${totalQty} items)`}
            onClick={onOpenBag}
          >
            <svg width="19" height="19" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <rect
                x="32"
                y="72"
                width="192"
                height="144"
                rx="16"
                stroke="currentColor"
                strokeWidth="18"
              />
              <path
                d="M88 72V64a40 40 0 0 1 80 0v8"
                stroke="currentColor"
                strokeWidth="18"
                strokeLinecap="round"
              />
            </svg>
            <span className="bag-count" id="bag-count">
              {totalQty}
            </span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            id="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                <line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
                <line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 256 256" fill="none" aria-hidden="true">
                <line x1="40" y1="80" x2="216" y2="80" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
                <line x1="40" y1="128" x2="216" y2="128" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
                <line x1="40" y1="176" x2="216" y2="176" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav-panel" aria-label="Mobile navigation">
          {ROUTES.map((item) => (
            <a
              key={item.path}
              href={routeToHash(item.path)}
              className={`mobile-nav-link${route === item.path ? ' is-active' : ''}`}
              aria-current={route === item.path ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
