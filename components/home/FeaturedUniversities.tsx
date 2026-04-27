import Link from 'next/link'
import type { University } from '@/types'
import UniversityCard from '@/components/universities/UniversityCard'

interface FeaturedUniversitiesProps {
  universities: University[]
}

export default function FeaturedUniversities({ universities }: FeaturedUniversitiesProps) {
  return (
    <section className="py-20">
      <div className="container-page">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm text-[#F59E0B] font-semibold uppercase tracking-widest mb-2">
              Top Picks
            </p>
            <h2 className="heading-display text-3xl sm:text-4xl text-[#0D0D0D]">
              Top Universities for African Students
            </h2>
          </div>
          <Link
            href="/universities"
            className="hidden sm:flex items-center gap-1 text-sm text-[#1E3A5F] font-semibold hover:gap-2 transition-all"
          >
            View all <span>→</span>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni) => (
            <UniversityCard key={uni.id} university={uni} />
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <Link href="/universities" className="btn-ghost inline-flex items-center gap-2">
            View all universities →
          </Link>
        </div>
      </div>
    </section>
  )
}
