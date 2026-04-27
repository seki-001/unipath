import Link from 'next/link'

const flagStrip = [
  { flag: '🇰🇪', label: 'Kenya' },
  { flag: '🇳🇬', label: 'Nigeria' },
  { flag: '🇩🇪', label: 'Germany' },
  { flag: '🇨🇦', label: 'Canada' },
  { flag: '🇳🇴', label: 'Norway' },
  { flag: '🇬🇧', label: 'UK' },
  { flag: '🇫🇮', label: 'Finland' },
  { flag: '🇳🇱', label: 'Netherlands' },
  { flag: '🇬🇭', label: 'Ghana' },
  { flag: '🇿🇦', label: 'South Africa' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white dot-grid">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 pointer-events-none" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#1E3A5F]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-page relative z-10 py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Pre-badge */}
          <div className="inline-flex items-center gap-2 bg-[#1E3A5F]/5 border border-[#1E3A5F]/10 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-sm text-[#1E3A5F] font-medium">100% Free for African Students</span>
          </div>

          {/* Main headline */}
          <h1 className="heading-display text-5xl sm:text-6xl lg:text-7xl text-[#0D0D0D] leading-[1.05] mb-6">
            Find Your University.
            <br />
            <span className="text-[#1E3A5F]">Fund Your Future.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-[#4B5563] max-w-2xl mx-auto mb-10 leading-relaxed">
            The cleanest way for African students to discover universities and fully-funded scholarships worldwide.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/universities" className="btn-primary text-base px-8 py-4 inline-flex items-center justify-center gap-2">
              Browse Universities
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <Link href="/scholarships" className="btn-ghost text-base px-8 py-4 inline-flex items-center justify-center gap-2">
              Find Scholarships
              <span className="text-[#10B981] font-semibold text-sm">10 Fully Funded →</span>
            </Link>
          </div>

          {/* Flag strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {flagStrip.map((item) => (
              <Link
                key={item.label}
                href={`/countries/${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className="flex items-center gap-1.5 text-sm text-[#4B5563] hover:text-[#1E3A5F] transition-colors group"
              >
                <span className="text-base">{item.flag}</span>
                <span className="group-hover:underline underline-offset-2">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
