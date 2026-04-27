import type { Metadata } from 'next'
import Link from 'next/link'
import { getCountries } from '@/lib/queries/countries'
import { countryFlagEmoji, formatTuition } from '@/lib/utils/formatting'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Study Destinations for African Students — Countries Guide',
  description:
    'Explore 19 countries to study abroad as an African student. Compare average tuition, cost of living, language, and scholarship opportunities.',
}

export default async function CountriesPage() {
  const countries = await getCountries().catch(() => [])

  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <nav className="text-sm text-[#9CA3AF] mb-4">
            <Link href="/" className="hover:text-[#1E3A5F]">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-[#0D0D0D]">Countries</span>
          </nav>
          <h1 className="heading-display text-4xl sm:text-5xl text-[#0D0D0D] mb-3">
            Study Destinations
          </h1>
          <p className="text-[#4B5563] text-lg max-w-2xl">
            {countries.length} countries — from free-tuition Germany to scholarship-rich Canada.
          </p>
        </div>
      </div>

      <div className="container-page py-12">
        {countries.length === 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { name: 'Germany', slug: 'germany', min: 0, max: 3000, unis: 5 },
              { name: 'Norway', slug: 'norway', min: 0, max: 2000, unis: 3 },
              { name: 'Canada', slug: 'canada', min: 6000, max: 15000, unis: 4 },
              { name: 'Finland', slug: 'finland', min: 8000, max: 18000, unis: 3 },
              { name: 'Netherlands', slug: 'netherlands', min: 8000, max: 18000, unis: 3 },
              { name: 'Kenya', slug: 'kenya', min: 1000, max: 5000, unis: 4 },
              { name: 'South Africa', slug: 'south-africa', min: 3000, max: 10000, unis: 2 },
              { name: 'Ghana', slug: 'ghana', min: 2000, max: 8000, unis: 2 },
              { name: 'Turkey', slug: 'turkey', min: 500, max: 4000, unis: 2 },
              { name: 'Poland', slug: 'poland', min: 2000, max: 5000, unis: 2 },
            ].map((c) => (
              <Link key={c.slug} href={`/countries/${c.slug}`} className="block group">
                <div className="card p-5 text-center hover:border-[#1E3A5F]/20 transition-all">
                  <div className="text-4xl mb-3">{countryFlagEmoji(c.name)}</div>
                  <div className="heading-display text-base text-[#0D0D0D] mb-1">{c.name}</div>
                  <div className="text-xs text-[#9CA3AF] mb-2">{c.unis} unis</div>
                  <div className="text-xs text-[#F59E0B] font-medium">
                    {formatTuition(c.min, c.max)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {countries.map((country) => (
              <Link key={country.slug} href={`/countries/${country.slug}`} className="block group">
                <div className="card p-5 text-center">
                  <div className="text-4xl mb-3">{countryFlagEmoji(country.name)}</div>
                  <div className="heading-display text-base text-[#0D0D0D] mb-1">{country.name}</div>
                  <div className="text-xs text-[#9CA3AF] mb-2">
                    {country.university_count} unis · {country.scholarship_count} scholarships
                  </div>
                  {(country.avg_tuition_min !== null || country.avg_tuition_max !== null) && (
                    <div className="text-xs text-[#F59E0B] font-medium">
                      {formatTuition(country.avg_tuition_min, country.avg_tuition_max)}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
