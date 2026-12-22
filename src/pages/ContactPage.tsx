import { useState } from 'react';
import { Building2, CheckCircle2, Mail, MapPin } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Contact</span>
          <h1 className="page-title">Get in touch with our team</h1>
          <p className="page-subtitle">
            Reach Action Potential Technologies Ltd for custom software
            engineering, partnerships, or business verification inquiries.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start', gap: 36 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <div className="card-icon" aria-hidden="true">
                <Building2 size={20} />
              </div>
              <h2 className="card-title">Corporate Information</h2>
              <p className="card-text">
                Action Potential Technologies Ltd
                <br />
                Private Company Limited by Shares
                <br />
                Company Registration No. 9929104 (CAC Nigeria)
              </p>
            </div>

            <div className="card">
              <div className="card-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <h2 className="card-title">Email Addresses</h2>
              <p className="card-text">
                General and projects:{' '}
                <a
                  href="mailto:hello@actionpotentialtech.com"
                  style={{ color: 'var(--cyan)' }}
                >
                  hello@actionpotentialtech.com
                </a>
                <br />
                App Support:{' '}
                <a
                  href="mailto:support@actionpotentialtech.com"
                  style={{ color: 'var(--cyan)' }}
                >
                  support@actionpotentialtech.com
                </a>
                <br />
                Privacy:{' '}
                <a
                  href="mailto:privacy@actionpotentialtech.com"
                  style={{ color: 'var(--cyan)' }}
                >
                  privacy@actionpotentialtech.com
                </a>
              </p>
            </div>

            <div className="card">
              <div className="card-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <h2 className="card-title">Location</h2>
              <p className="card-text">
                Abuja, Federal Republic of Nigeria
                <br />
                Business hours: Monday to Friday, 09:00 to 17:00 WAT
              </p>
            </div>
          </div>

          <div className="card">
            <h2 className="card-title" style={{ marginBottom: 8 }}>
              Send a Message
            </h2>
            <p className="card-text" style={{ marginBottom: 22 }}>
              Share an overview of your project, timeline, or inquiry. We reply
              within one business day.
            </p>

            {submitted ? (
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
                  Message prepared
                </div>
                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: '0.92rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Thank you, {name}. You can also send your note directly via{' '}
                  <a
                    href={`mailto:hello@actionpotentialtech.com?subject=${encodeURIComponent(`Inquiry from ${name}${organization ? ` (${organization})` : ''}`)}&body=${encodeURIComponent(message)}`}
                    style={{ color: 'var(--cyan)' }}
                  >
                    hello@actionpotentialtech.com
                  </a>
                  .
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                <div>
                  <label htmlFor="c-name" className="field-label">
                    Full Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    className="input-field"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="c-email" className="field-label">
                    Work Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    className="input-field"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="c-org" className="field-label">
                    Organization (Optional)
                  </label>
                  <input
                    id="c-org"
                    type="text"
                    className="input-field"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or team name"
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="field-label">
                    How can we help?
                  </label>
                  <textarea
                    id="c-msg"
                    required
                    rows={5}
                    className="textarea-field"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the product, platform, or question."
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
