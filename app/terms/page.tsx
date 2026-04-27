import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — UniPathAfrica',
  description: 'UniPathAfrica terms of service — please read before using our platform.',
}

export default function TermsPage() {
  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <h1 className="heading-display text-4xl text-[#0D0D0D] mb-2">Terms of Service</h1>
          <p className="text-[#9CA3AF] text-sm">Last updated: January 2025</p>
        </div>
      </div>

      <div className="container-page py-12">
        <div className="max-w-3xl space-y-8 text-[#4B5563] leading-relaxed">

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing or using UniPathAfrica (&ldquo;the Platform&rdquo;), you agree to be bound by these Terms of Service.
              If you do not agree to these terms, please do not use the Platform.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">2. Description of Service</h2>
            <p>
              UniPathAfrica is an independent university and scholarship discovery platform. We aggregate
              publicly available information about universities, scholarships, and study destinations to help
              African students explore their educational options.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">3. Disclaimer of Accuracy</h2>
            <p>
              <strong>Important:</strong> All tuition figures, scholarship amounts, deadlines, eligibility criteria,
              and other information on this platform are estimates and may be out of date. UniPathAfrica is an
              independent discovery platform — we are not affiliated with any university or scholarship programme.
            </p>
            <p className="mt-3">
              Always verify information with the official university website or scholarship organisation before
              making any application, financial commitment, or life decision.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">4. No Professional Advice</h2>
            <p>
              The content on UniPathAfrica is for informational purposes only. Nothing on this platform
              constitutes legal, financial, immigration, or academic advice. For visa applications, scholarship
              eligibility, and university admission, consult the relevant official bodies or a qualified professional.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">5. Intellectual Property</h2>
            <p>
              The design, layout, and original content of UniPathAfrica are owned by UniPathAfrica. University
              names, scholarship names, and factual information remain the property of their respective owners.
              You may not reproduce, distribute, or create derivative works from our content without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">6. Third-Party Links</h2>
            <p>
              Our platform links to external university and scholarship websites. UniPathAfrica has no control
              over these third-party sites and is not responsible for their content, accuracy, or practices.
              Links do not constitute endorsement.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">7. Advertising</h2>
            <p>
              UniPathAfrica displays advertisements via Google AdSense to support the free operation of this
              platform. Advertisements are clearly distinguished from editorial content. We do not endorse
              advertised products or services.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">8. Limitation of Liability</h2>
            <p>
              UniPathAfrica is provided &ldquo;as is&rdquo; without warranties of any kind. To the maximum extent
              permitted by law, UniPathAfrica shall not be liable for any direct, indirect, incidental, or
              consequential damages arising from your use of the platform or reliance on information contained herein.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">9. Prohibited Uses</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Scrape or bulk-download platform content without permission</li>
              <li>Use the platform to send spam or unsolicited communications</li>
              <li>Attempt to gain unauthorised access to any part of our systems</li>
              <li>Use automated tools to overload or disrupt the platform</li>
              <li>Misrepresent your identity or affiliation with any organisation</li>
            </ul>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be posted on this page
              with an updated date. Continued use of the platform constitutes acceptance of updated terms.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">11. Governing Law</h2>
            <p>
              These terms are governed by the laws of Kenya. Any disputes shall be subject to the exclusive
              jurisdiction of the courts of Nairobi, Kenya.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">12. Contact</h2>
            <p>
              Questions about these terms? Contact us at:{' '}
              <a href="mailto:legal@unipathafrica.com" className="text-[#1E3A5F] underline">
                legal@unipathafrica.com
              </a>
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}
