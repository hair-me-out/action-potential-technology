import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { ActionPotentialCanvas3D } from '../components/ActionPotentialCanvas3D';
import { PulseDeskApp } from '../components/products/PulseDeskApp';
import { WaveformApp } from '../components/products/WaveformApp';
import { LedgerKitApp } from '../components/products/LedgerKitApp';

interface HomePageProps {
  onNavigate: (to: string) => void;
}

type ProductTabId = 'pulsedesk' | 'waveform' | 'ledgerkit';

const CAPABILITIES = [
  {
    icon: Globe,
    title: 'Web Applications',
    description:
      'Responsive websites and browser applications engineered for fast load times, clear navigation, and reliable accessibility across desktop and mobile.',
    deliverables: 'React, TypeScript, Progressive Web Apps, REST and GraphQL APIs',
  },
  {
    icon: Smartphone,
    title: 'Mobile Software',
    description:
      'Native iOS, macOS, and cross-platform mobile applications designed around platform guidelines, smooth frame rates, and offline resilience.',
    deliverables: 'SwiftUI, App Store compliance, local-first storage, push services',
  },
  {
    icon: Code2,
    title: 'Custom Business Systems',
    description:
      'Internal dashboards, billing workflows, and operational tools built specifically for how your team works rather than forcing workarounds.',
    deliverables: 'Role-based access, audit logs, data export, reporting modules',
  },
  {
    icon: Workflow,
    title: 'Systems Integration',
    description:
      'Clean API bridges and background automation connecting payment gateways, accounting tools, and existing databases without brittle scripts.',
    deliverables: 'Webhooks, scheduled syncs, payment APIs, cloud infrastructure',
  },
];

const PROCESS_STEPS = [
  {
    stage: 'Stage One',
    title: 'Discovery and Scope',
    description:
      'We define the technical requirements, target platforms, user flows, and measurable milestones before writing production code.',
  },
  {
    stage: 'Stage Two',
    title: 'Interface Architecture',
    description:
      'We design the component hierarchy, data model, and interactive prototypes so navigation and performance constraints are verified early.',
  },
  {
    stage: 'Stage Three',
    title: 'Iterative Engineering',
    description:
      'We build in focused releases with automated checks, memory profiling, and regular live builds you can test directly in the browser or on device.',
  },
  {
    stage: 'Stage Four',
    title: 'Release and Support',
    description:
      'We handle deployment, App Store submission readiness, documentation, and ongoing maintenance after launch.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeProduct, setActiveProduct] = useState<ProductTabId>('pulsedesk');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <>
      <section className="hero-section">
        <ActionPotentialCanvas3D className="hero-canvas-layer" />
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-kicker">
              Action Potential Technologies Ltd
            </span>
            <h1 className="hero-title">
              Software built for{' '}
              <span className="text-gradient">speed and clarity.</span>
            </h1>
            <p className="hero-subtitle">
              We design and engineer web applications, native Apple platform
              apps, and custom business software. Every product is built to run
              fast, stay light on system memory, and hold up in daily use.
            </p>
            <div className="hero-cta-row">
              <a
                href="/products"
                className="btn btn-primary"
                onClick={(e) => handleLink(e, '/products')}
              >
                Explore Products
                <ArrowRight size={17} />
              </a>
              <a
                href="/contact"
                className="btn btn-secondary"
                onClick={(e) => handleLink(e, '/contact')}
              >
                Start a Conversation
              </a>
            </div>
            <div className="hero-platforms" aria-label="Supported platforms">
              <span className="platform-chip">iOS and iPadOS</span>
              <span className="platform-chip">macOS</span>
              <span className="platform-chip">Web Applications</span>
              <span className="platform-chip">Cloud APIs</span>
            </div>
          </div>

          <div className="hero-visual-card">
            <div className="hero-emblem-panel">
              <figure className="hero-logo-figure" style={{ margin: '0 0 20px' }}>
                <img
                  src="/action-potential-logo.jpg"
                  alt="Action Potential Technologies emblem"
                />
              </figure>
              <div className="hero-facts-grid">
                <div className="hero-fact">
                  <span className="hero-fact-label">Legal Entity</span>
                  <span className="hero-fact-value">Private Limited (RC 9929104)</span>
                </div>
                <div className="hero-fact">
                  <span className="hero-fact-label">Headquarters</span>
                  <span className="hero-fact-value">Abuja, Nigeria</span>
                </div>
                <div className="hero-fact">
                  <span className="hero-fact-label">Live Products</span>
                  <span className="hero-fact-value">PulseDesk, Waveform, LedgerKit</span>
                </div>
                <div className="hero-fact">
                  <span className="hero-fact-label">Support Channel</span>
                  <span className="hero-fact-value">Direct Engineering Desk</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-bordered" id="products-preview">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="section-label">Working Products</span>
            <h2 className="section-title">
              Interactive software you can test right now.
            </h2>
            <p className="section-desc">
              Instead of static screenshots, try our browser utilities directly
              below. Each tool runs locally in your browser with zero account
              wall and minimal memory footprint.
            </p>
          </div>

          <div className="showcase-stage" data-scroll-stage>
            <div className="showcase-frame">
              <div
                className="product-tabs"
                role="tablist"
                aria-label="Interactive product demos"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeProduct === 'pulsedesk'}
                  className="product-tab"
                  onClick={() => setActiveProduct('pulsedesk')}
                >
                  <Layers size={16} />
                  PulseDesk
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeProduct === 'waveform'}
                  className="product-tab"
                  onClick={() => setActiveProduct('waveform')}
                >
                  <Cpu size={16} />
                  Waveform
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeProduct === 'ledgerkit'}
                  className="product-tab"
                  onClick={() => setActiveProduct('ledgerkit')}
                >
                  <Code2 size={16} />
                  LedgerKit
                </button>

                <a
                  href="/products"
                  className="btn btn-secondary btn-sm"
                  style={{ marginLeft: 'auto' }}
                  onClick={(e) => handleLink(e, '/products')}
                >
                  Open Full Catalog
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="showcase-body">
                {activeProduct === 'pulsedesk' && <PulseDeskApp />}
                {activeProduct === 'waveform' && <WaveformApp />}
                {activeProduct === 'ledgerkit' && <LedgerKitApp />}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-bordered" id="capabilities">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="section-label">Capabilities</span>
            <h2 className="section-title">
              Practical engineering across web, mobile, and backend systems.
            </h2>
            <p className="section-desc">
              We focus on clean architecture, maintainable codebases, and fast
              interfaces that remain easy to operate as your organization grows.
            </p>
          </div>

          <div className="grid-4">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="card" data-reveal>
                  <div className="card-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.description}</p>
                  <div className="card-meta">{item.deliverables}</div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-bordered" id="process">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="section-label">Engineering Process</span>
            <h2 className="section-title">
              Structured delivery from specification to production.
            </h2>
            <p className="section-desc">
              Every project follows four clear stages so technical decisions,
              timelines, and quality checks remain transparent from day one.
            </p>
          </div>

          <div className="grid-4">
            {PROCESS_STEPS.map((step) => (
              <article key={step.title} className="process-card" data-reveal>
                <span className="process-step-tag">{step.stage}</span>
                <h3 className="card-title">{step.title}</h3>
                <p className="card-text">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-bordered" id="company">
        <div className="container">
          <div className="company-panel" data-reveal>
            <div>
              <span className="section-label">About the Company</span>
              <h2 className="section-title">
                Action Potential Technologies Ltd
              </h2>
              <p
                className="section-desc"
                style={{ marginBottom: 18 }}
              >
                Action Potential Technologies Ltd is a private software company
                incorporated under the Companies and Allied Matters Act 2020 in
                the Federal Republic of Nigeria. We develop first-party
                productivity utilities and build custom software for clients
                operating across web and Apple platforms.
              </p>
              <p className="section-desc" style={{ marginBottom: 28 }}>
                Our applications are designed around data minimization,
                predictable performance, and straightforward user support. Users
                can reach our engineering desk directly for product assistance
                or review our published privacy practices at any time.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href="/support"
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => handleLink(e, '/support')}
                >
                  App Support
                </a>
                <a
                  href="/privacy"
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => handleLink(e, '/privacy')}
                >
                  Privacy Policy
                </a>
                <a
                  href="/terms"
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => handleLink(e, '/terms')}
                >
                  Terms of Service
                </a>
              </div>
            </div>

            <dl className="entity-list">
              <div className="entity-item">
                <dt>Registered Name</dt>
                <dd>Action Potential Technologies Ltd</dd>
              </div>
              <div className="entity-item">
                <dt>Company Registration Number</dt>
                <dd>RC 9929104 (Corporate Affairs Commission, Nigeria)</dd>
              </div>
              <div className="entity-item">
                <dt>Company Type</dt>
                <dd>Private Company Limited by Shares</dd>
              </div>
              <div className="entity-item">
                <dt>Primary Location</dt>
                <dd>Abuja, Federal Republic of Nigeria</dd>
              </div>
              <div className="entity-item">
                <dt>Contact and Support</dt>
                <dd>hello@actionpotentialtech.com</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel" data-reveal>
            <h2>Have a product or engineering project in mind?</h2>
            <p>
              Speak directly with our team about web applications, iOS and macOS
              software, or technical support for any Action Potential product.
            </p>
            <div className="cta-actions">
              <a
                href="/contact"
                className="btn btn-primary"
                onClick={(e) => handleLink(e, '/contact')}
              >
                Contact Our Team
                <ArrowRight size={17} />
              </a>
              <a
                href="/support"
                className="btn btn-secondary"
                onClick={(e) => handleLink(e, '/support')}
              >
                Visit Product Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
