import { ROUTES, RoutePath, routeToHash } from '../utils/router';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-brand">Alex Shito</span>
        <nav className="footer-nav" aria-label="Footer">
          {ROUTES.map((item) => (
            <a
              key={item.path}
              href={routeToHash(item.path)}
              className="footer-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.path);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <span>© 2026 Alex Shito</span>
      </div>
    </footer>
  );
}
