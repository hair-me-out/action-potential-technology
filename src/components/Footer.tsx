interface FooterProps {
  onNavigate: (to: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a
              href="/"
              className="brand-link"
              onClick={(e) => handleLink(e, '/')}
              style={{ marginBottom: 14 }}
            >
              <span className="brand-logo-wrap" aria-hidden="true">
                <img
                  src="/action-potential-logo.jpg"
                  alt=""
                  className="brand-logo-img"
                />
              </span>
              <span className="brand-name">
                <span className="brand-name-main">
                  Action Potential Technologies Ltd
                </span>
                <span className="brand-name-sub">RC 9929104</span>
              </span>
            </a>
            <p
              style={{
                margin: '12px 0 14px',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                maxWidth: 340,
                lineHeight: 1.6,
              }}
            >
              Private software engineering company incorporated in the Federal
              Republic of Nigeria. Building web applications, Apple platform
              apps, and custom business systems.
            </p>
            <p
              style={{
                margin: 0,
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
              }}
            >
              Abuja, Federal Republic of Nigeria
            </p>
          </div>

          <div>
            <h3 className="footer-col-title">Products</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleLink(e, '/products')}
                >
                  PulseDesk
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleLink(e, '/products')}
                >
                  Waveform
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleLink(e, '/products')}
                >
                  LedgerKit
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleLink(e, '/products')}
                >
                  All Products
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="/#capabilities"
                  onClick={(e) => handleLink(e, '/#capabilities')}
                >
                  Capabilities
                </a>
              </li>
              <li>
                <a
                  href="/#process"
                  onClick={(e) => handleLink(e, '/#process')}
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="/#company"
                  onClick={(e) => handleLink(e, '/#company')}
                >
                  About
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Support and Legal</h3>
            <ul className="footer-links">
              <li>
                <a href="/support" onClick={(e) => handleLink(e, '/support')}>
                  App Support
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleLink(e, '/terms')}>
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="mailto:support@actionpotentialtech.com">
                  support@actionpotentialtech.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} Action Potential Technologies Ltd.
            All rights reserved.
          </span>
          <span>
            Registered under the Companies and Allied Matters Act 2020 (RC
            9929104)
          </span>
        </div>
      </div>
    </footer>
  );
}
