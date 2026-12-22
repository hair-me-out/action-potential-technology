import { ArrowRight } from 'lucide-react';
import { PulseDeskApp } from '../components/products/PulseDeskApp';
import { WaveformApp } from '../components/products/WaveformApp';
import { LedgerKitApp } from '../components/products/LedgerKitApp';

interface ProductsPageProps {
  onNavigate: (to: string) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Products</span>
          <h1 className="page-title">Software built by Action Potential</h1>
          <p className="page-subtitle">
            All three products below include a live interactive browser edition.
            Every app follows a local-first architecture with no forced account
            registration required to try core features.
          </p>
        </div>
      </section>

      <section className="section">
        <div
          className="container"
          style={{ display: 'flex', flexDirection: 'column', gap: 40 }}
        >
          <article className="showcase-frame" id="pulsedesk">
            <div className="showcase-body">
              <PulseDeskApp />
              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Version 1.2 available on Web and iOS
                </span>
                <div style={{ display: 'flex', gap: 10 }}>
                  <a
                    href="/support"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => handleLink(e, '/support')}
                  >
                    Product Support
                  </a>
                  <a
                    href="/privacy"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => handleLink(e, '/privacy')}
                  >
                    Privacy Details
                  </a>
                </div>
              </div>
            </div>
          </article>

          <article className="showcase-frame" id="waveform">
            <div className="showcase-body">
              <WaveformApp />
              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Version 1.0 available on Web and macOS
                </span>
                <div style={{ display: 'flex', gap: 10 }}>
                  <a
                    href="/support"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => handleLink(e, '/support')}
                  >
                    Product Support
                  </a>
                  <a
                    href="/privacy"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => handleLink(e, '/privacy')}
                  >
                    Privacy Details
                  </a>
                </div>
              </div>
            </div>
          </article>

          <article className="showcase-frame" id="ledgerkit">
            <div className="showcase-body">
              <LedgerKitApp />
              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Version 1.1 available on Web and iOS
                </span>
                <div style={{ display: 'flex', gap: 10 }}>
                  <a
                    href="/support"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => handleLink(e, '/support')}
                  >
                    Product Support
                  </a>
                  <a
                    href="/privacy"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => handleLink(e, '/privacy')}
                  >
                    Privacy Details
                  </a>
                </div>
              </div>
            </div>
          </article>

          <div className="cta-panel">
            <h2>Need custom software for your organization?</h2>
            <p>
              We build dedicated web and mobile products tailored to your
              operational requirements.
            </p>
            <div className="cta-actions">
              <a
                href="/contact"
                className="btn btn-primary"
                onClick={(e) => handleLink(e, '/contact')}
              >
                Request a Consultation
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
