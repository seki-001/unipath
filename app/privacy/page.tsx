import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — UniPathAfrica',
  description: 'UniPathAfrica privacy policy — how we collect, use, and protect your data.',
}

export default function PrivacyPage() {
  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <h1 className="heading-display text-4xl text-[#0D0D0D] mb-2">Privacy Policy</h1>
          <p className="text-[#9CA3AF] text-sm">Last updated: January 2025</p>
        </div>
      </div>

      <div className="container-page py-12">
        <div className="max-w-3xl prose-custom space-y-8 text-[#4B5563] leading-relaxed">

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">1. Who We Are</h2>
            <p>
              UniPathAfrica (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is an independent university and scholarship discovery platform
              designed to help African students find educational opportunities worldwide. Our website is located at unipathafrica.com.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">2. Information We Collect</h2>
            <h3 className="text-lg font-semibold text-[#0D0D0D] mb-2">Information you provide voluntarily</h3>
            <p>We do not currently require account registration. If you contact us via email, we collect your email address and the content of your message.</p>

            <h3 className="text-lg font-semibold text-[#0D0D0D] mb-2 mt-4">Automatically collected information</h3>
            <p>When you visit our site, we may automatically collect:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>IP address and approximate location</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent</li>
              <li>Referring website</li>
              <li>Device type (mobile/desktop)</li>
            </ul>
            <p className="mt-3">This information is collected via Google Analytics and helps us improve the platform.</p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">3. Cookies</h2>
            <p>We use cookies for:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>Analytics:</strong> Google Analytics cookies to understand how users interact with our site</li>
              <li><strong>Advertising:</strong> Google AdSense cookies to serve relevant advertisements</li>
              <li><strong>Preferences:</strong> To remember your settings (e.g., filter preferences)</li>
            </ul>
            <p className="mt-3">
              You can control cookies through your browser settings. Disabling cookies may affect some site functionality.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">4. Google AdSense</h2>
            <p>
              We use Google AdSense to display advertisements on our platform. Google may use cookies and web beacons
              to collect data about your visits to this and other websites to provide targeted advertisements.
              You can opt out of personalised advertising at{' '}
              <a href="https://www.google.com/settings/ads" className="text-[#1E3A5F] underline" target="_blank" rel="noopener noreferrer">
                google.com/settings/ads
              </a>.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">5. How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Improve our platform and content quality</li>
              <li>Analyse traffic patterns and popular content</li>
              <li>Display relevant advertisements via Google AdSense</li>
              <li>Respond to user inquiries</li>
              <li>Comply with legal obligations</li>
            </ul>
            <p className="mt-3">We do not sell your personal data to third parties.</p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">6. Data Accuracy Disclaimer</h2>
            <p>
              UniPathAfrica is an independent discovery platform. Tuition figures, scholarship deadlines, and
              university information are collected from public sources and are provided for informational purposes only.
              We do not guarantee accuracy or completeness. Always verify information with official university
              or scholarship websites before making any application or financial decisions.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">7. Third-Party Links</h2>
            <p>
              Our platform contains links to external university and scholarship websites. We are not responsible
              for the privacy practices or content of these third-party sites. We encourage you to review the
              privacy policies of any external sites you visit.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">8. Data Retention</h2>
            <p>
              Analytics data is retained for 26 months as per Google Analytics default settings.
              Any personal communications (emails) are retained for up to 2 years.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">9. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction or deletion of your data</li>
              <li>Object to data processing</li>
              <li>Data portability</li>
            </ul>
            <p className="mt-3">To exercise these rights, contact us at privacy@unipathafrica.com.</p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">10. Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. Changes will be posted on this page with an
              updated date. Continued use of the platform after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">11. Contact</h2>
            <p>
              Questions about this policy? Contact us at:{' '}
              <a href="mailto:privacy@unipathafrica.com" className="text-[#1E3A5F] underline">
                privacy@unipathafrica.com
              </a>
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}
