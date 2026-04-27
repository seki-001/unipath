import Link from 'next/link'
import type { Country } from '@/types'
import { countryFlagEmoji } from '@/lib/utils/formatting'

interface StudyByCountryProps {
  countries: Country[]
}

export default function StudyByCountry({ countries }: StudyByCountryProps) {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="text-center mb-12">
          <p className="text-sm text-[#1E3A5F] font-semibold uppercase tracking-widest mb-2">
            Study Destinations
          </p>
          <h2 className="heading-display text-3xl sm:text-4xl text-[#0D0D0D]">
            Explore by Country
          </h2>
          <p className="text-[#4B5563] mt-3 max-w-xl mx-auto">
            From tuition-free Germany to scholarship-rich Canada — find the right destination for your ambitions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          {countries.map((country) => (
            <Link
              key={country.slug}
              href={`/countries/${country.slug}`}
              className="flex items-center gap-2 bg-white border border-gray-200 hover:border-[#1E3A5F]/40 hover:bg-[#1E3A5F]/5 rounded-full px-5 py-2.5 text-sm font-medium text-[#0D0D0D] transition-all duration-200 group shadow-sm hover:shadow"
            >
              <span className="text-base">{countryFlagEmoji(country.name)}</span>
              <span>{country.name}</span>
              {country.university_count > 0 && (
                <span className="text-xs text-[#9CA3AF] group-hover:text-[#1E3A5F] transition-colors">
                  {country.university_count} unis
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/countries" className="text-sm text-[#1E3A5F] font-semibold hover:underline underline-offset-2">
            View all countries →
          </Link>
        </div>
      </div>
    </section>
  )
}
