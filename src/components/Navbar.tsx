import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '../hooks/useRouter';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (to: string) => void;
}

const NAV_ITEMS = [
  { label: 'Products', to: '/products', match: '/products' },
  { label: 'Capabilities', to: '/#capabilities', match: '' },
  { label: 'Process', to: '/#process', match: '' },
  { label: 'Company', to: '/#company', match: '' },
  { label: 'Support', to: '/support', match: '/support' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(to);
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <a
            href="/"
            className="brand-link"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <span className="brand-logo-wrap" aria-hidden="true">
              <img
                src="/action-potential-logo.jpg"
                alt=""
                className="brand-logo-img"
              />
            </span>
            <span className="brand-name">
              <span className="brand-name-main">Action Potential</span>
              <span className="brand-name-sub">Technologies Ltd</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="nav-link"
                aria-current={
                  item.match && currentPath === item.match ? 'page' : undefined
                }
                onClick={(e) => handleLinkClick(e, item.to)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href="/contact"
              className="btn btn-primary btn-sm"
              onClick={(e) => handleLinkClick(e, '/contact')}
            >
              Contact
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="mobile-drawer-link"
                aria-current={
                  item.match && currentPath === item.match ? 'page' : undefined
                }
                onClick={(e) => handleLinkClick(e, item.to)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact"
              className="btn btn-primary"
              style={{ marginTop: 8 }}
              onClick={(e) => handleLinkClick(e, '/contact')}
            >
              Contact Us
            </a>
          </nav>
        </>
      )}
    </>
  );
}
