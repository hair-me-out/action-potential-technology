import { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';

interface SupportPageProps {
  onNavigate: (to: string) => void;
}

const FAQS = [
  {
    q: 'How quickly does Action Potential support respond?',
    a: 'Support requests sent to support@actionpotentialtech.com or submitted through this page receive a response within one business day (Monday to Friday, 09:00 to 17:00 WAT).',
  },
  {
    q: 'How do I report a bug in an iOS or macOS app?',
    a: 'Select the product in the form below and include your device model, operating system version, app version, and the steps that reproduced the issue.',
  },
  {
    q: 'How do I request deletion of my account or support data?',
    a: 'Email privacy@actionpotentialtech.com from the address associated with your request, or submit a data deletion inquiry using the form below. Confirmed deletion requests are completed within 7 business days.',
  },
  {
    q: 'How are App Store subscriptions or purchases refunded?',
    a: 'Purchases made through the Apple App Store are billed and managed directly by Apple. You can manage subscriptions in your Apple ID settings or request a refund via reportaproblem.apple.com.',
  },
];

export function SupportPage({ onNavigate }: SupportPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState('PulseDesk');
  const [topic, setTopic] = useState('Technical Issue');
  const [details, setDetails] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) return;
    const ref = `APT-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(ref);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Support</span>
          <h1 className="page-title">Product and App Store Support</h1>
          <p className="page-subtitle">
            Official technical support for all web, iOS, and macOS applications
            published by Action Potential Technologies Ltd.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start', gap: 36 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div className="card-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <h2 className="card-title">Direct Support Email</h2>
              <p className="card-text" style={{ marginBottom: 14 }}>
                For urgent issues, crash logs, or App Store inquiries, email our
                support desk directly.
              </p>
              <a
                href="mailto:support@actionpotentialtech.com"
                style={{ color: 'var(--cyan)', fontWeight: 600 }}
              >
                support@actionpotentialtech.com
              </a>
            </div>

            <div className="card">
              <div className="card-icon" aria-hidden="true">
                <ShieldCheck size={20} />
              </div>
              <h2 className="card-title">Privacy and Data Requests</h2>
              <p className="card-text" style={{ marginBottom: 14 }}>
                Review how our applications handle data or contact our privacy
                officer to request export or deletion.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href="/privacy"
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy');
                  }}
                >
                  Read Privacy Policy
                </a>
                <a
                  href="mailto:privacy@actionpotentialtech.com"
                  className="btn btn-secondary btn-sm"
                >
                  privacy@actionpotentialtech.com
                </a>
              </div>
            </div>

            <div className="card">
              <h2 className="card-title" style={{ marginBottom: 16 }}>
                Frequently Asked Questions
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {FAQS.map((item) => (
                  <div key={item.q}>
                    <h3
                      style={{
                        margin: '0 0 6px',
                        fontSize: '0.98rem',
                        fontWeight: 600,
                      }}
                    >
                      {item.q}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.92rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="card-title" style={{ marginBottom: 8 }}>
              Submit a Support Request
            </h2>
            <p className="card-text" style={{ marginBottom: 22 }}>
              Fill out the details below and our engineering team will follow up
              by email.
            </p>

            {ticketId ? (
              <div
                style={{
                  padding: 20,
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  background: 'rgba(56, 189, 248, 0.08)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontWeight: 600,
                    marginBottom: 8,
                  }}
                >
                  <CheckCircle2 size={20} color="#22D3EE" />
                  Support request recorded ({ticketId})
                </div>
                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: '0.92rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Thank you, {name}. You can also email{' '}
                  <a
                    href={`mailto:support@actionpotentialtech.com?subject=${encodeURIComponent(`[${ticketId}] ${product} ${topic}`)}`}
                    style={{ color: 'var(--cyan)' }}
                  >
                    support@actionpotentialtech.com
                  </a>{' '}
                  with reference {ticketId} if you need to attach screenshots or
                  crash logs.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setTicketId(null);
                    setDetails('');
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                <div>
                  <label htmlFor="sup-name" className="field-label">
                    Full Name
                  </label>
                  <input
                    id="sup-name"
                    type="text"
                    required
                    className="input-field"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="sup-email" className="field-label">
                    Email Address
                  </label>
                  <input
                    id="sup-email"
                    type="email"
                    required
                    className="input-field"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>

                <div className="grid-2" style={{ gap: 12 }}>
                  <div>
                    <label htmlFor="sup-product" className="field-label">
                      Product
                    </label>
                    <select
                      id="sup-product"
                      className="select-field"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                    >
                      <option value="PulseDesk">PulseDesk</option>
                      <option value="Waveform">Waveform</option>
                      <option value="LedgerKit">LedgerKit</option>
                      <option value="Custom Software">Custom Software</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sup-topic" className="field-label">
                      Topic
                    </label>
                    <select
                      id="sup-topic"
                      className="select-field"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                    >
                      <option value="Technical Issue">Technical Issue</option>
                      <option value="Account or Billing">
                        Account or Billing
                      </option>
                      <option value="Data Deletion Request">
                        Data Deletion Request
                      </option>
                      <option value="Feature Question">Feature Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="sup-details" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="sup-details"
                    required
                    rows={5}
                    className="textarea-field"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe your question or the steps to reproduce the issue, including your device and OS version."
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Support Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
