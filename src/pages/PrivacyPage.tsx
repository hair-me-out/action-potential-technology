export function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Legal</span>
          <h1 className="page-title">Privacy Policy</h1>
          <p className="page-subtitle">
            Effective Date: October 12, 2026. Applies to all websites and
            software applications operated by Action Potential Technologies Ltd.
          </p>
        </div>
      </section>

      <section className="container prose">
        <h2>1. Who We Are</h2>
        <p>
          Action Potential Technologies Ltd (Company Registration No. 9929104)
          is a private company limited by shares incorporated in the Federal
          Republic of Nigeria with offices in Abuja. References to "we", "us",
          or "our" refer to Action Potential Technologies Ltd.
        </p>

        <h2>2. Information We Collect</h2>
        <p>
          We follow a data-minimization approach across our website and mobile
          applications:
        </p>
        <ul>
          <li>
            <strong>Local Application Data:</strong> Interactive utilities such
            as PulseDesk, Waveform, and LedgerKit store user workspace data
            locally on your device or browser unless you explicitly enable cloud
            synchronization.
          </li>
          <li>
            <strong>Direct Inquiries and Support:</strong> When you contact us
            by email or submit a support or project inquiry form, we collect the
            name, email address, and message content you provide so we can
            respond.
          </li>
          <li>
            <strong>Basic Operational Logs:</strong> Our hosting infrastructure
            may record standard server request logs (such as IP address, request
            timestamp, and HTTP status code) solely for security, abuse
            prevention, and reliability.
          </li>
        </ul>

        <h2>3. How We Use Information</h2>
        <p>We use collected information strictly to:</p>
        <ul>
          <li>Provide, maintain, and troubleshoot our software products.</li>
          <li>Respond to customer support, technical, and business inquiries.</li>
          <li>Protect our services against fraud, abuse, and security incidents.</li>
          <li>Comply with applicable Nigerian and international legal obligations.</li>
        </ul>

        <h2>4. Data Sharing and Selling</h2>
        <p>
          We do not sell personal information, and we do not embed third-party
          advertising SDKs or cross-app tracking identifiers in our websites or
          Apple platform applications. Information is shared only with essential
          infrastructure providers (such as hosting or email delivery) bound by
          confidentiality obligations, or when required by law.
        </p>

        <h2>5. Data Retention</h2>
        <p>
          Support emails and inquiry records are retained only for as long as
          necessary to resolve your request and meet statutory record-keeping
          requirements. Local browser or device storage remains under your
          direct control and can be cleared at any time from your browser or app
          settings.
        </p>

        <h2>6. Your Rights and Data Deletion</h2>
        <p>
          You may request access to, correction of, export of, or deletion of
          any personal information we hold about you. To submit a privacy or
          account deletion request, email{' '}
          <a href="mailto:privacy@actionpotentialtech.com">
            privacy@actionpotentialtech.com
          </a>
          . We verify and process confirmed deletion requests within 7 business
          days.
        </p>

        <h2>7. Children&apos;s Privacy</h2>
        <p>
          Our software and websites are intended for general professional and
          business use and are not directed to children under 13. We do not
          knowingly collect personal information from children.
        </p>

        <h2>8. Updates to This Policy</h2>
        <p>
          We may update this Privacy Policy as our products evolve. Any changes
          will be posted on this page with an updated effective date.
        </p>

        <h2>9. Contact</h2>
        <p>
          Questions about this Privacy Policy may be directed to Action
          Potential Technologies Ltd at{' '}
          <a href="mailto:privacy@actionpotentialtech.com">
            privacy@actionpotentialtech.com
          </a>
          , Abuja, Federal Republic of Nigeria.
        </p>
      </section>
    </>
  );
}
