import Link from 'next/link'

const footerLinks = {
  Discover: [
    { href: '/universities', label: 'Universities' },
    { href: '/scholarships', label: 'Scholarships' },
    { href: '/countries', label: 'Study Destinations' },
    { href: '/blog', label: 'Blog' },
  ],
  Tools: [
    { href: '/tools/cost-calculator', label: 'Cost Calculator' },
    { href: '/tools/eligibility-checker', label: 'Eligibility Checker' },
  ],
  Company: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
}

const popularCountries = [
  { href: '/countries/germany', label: '🇩🇪 Germany' },
  { href: '/countries/canada', label: '🇨🇦 Canada' },
  { href: '/countries/norway', label: '🇳🇴 Norway' },
  { href: '/countries/finland', label: '🇫🇮 Finland' },
  { href: '/countries/netherlands', label: '🇳🇱 Netherlands' },
  { href: '/countries/kenya', label: '🇰🇪 Kenya' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0D1117] text-gray-400">
      <div className="container-page py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="heading-display text-2xl text-white mb-4 block">
              UniPath<span className="text-[#F59E0B]">Africa</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              The cleanest, most trustworthy place for African students to discover universities and scholarships worldwide.
            </p>
            <div className="flex gap-3 mt-6 flex-wrap">
              {popularCountries.map((c) => (
                <Link key={c.href} href={c.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {c.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-4">{section}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-xs text-gray-500 leading-relaxed text-center max-w-3xl mx-auto">
            <em>Tuition figures are estimates. Always verify with the official university website. UniPathAfrica is an independent discovery platform.</em>
          </p>
          <p className="text-xs text-gray-600 text-center mt-4">
            © {new Date().getFullYear()} UniPathAfrica. Built for African students. Clean. Fast. Trustworthy.
          </p>
        </div>
      </div>
    </footer>
  )
}
