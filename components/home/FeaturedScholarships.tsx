import Link from 'next/link'
import type { Scholarship } from '@/types'
import ScholarshipCard from '@/components/scholarships/ScholarshipCard'

interface FeaturedScholarshipsProps {
  scholarships: Scholarship[]
}

export default function FeaturedScholarships({ scholarships }: FeaturedScholarshipsProps) {
  return (
    <section className="section-alt py-20">
      <div className="container-page">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm text-[#10B981] font-semibold uppercase tracking-widest mb-2">
              Fully Funded
            </p>
            <h2 className="heading-display text-3xl sm:text-4xl text-[#0D0D0D]">
              Scholarships for African Students
            </h2>
          </div>
          <Link
            href="/scholarships"
            className="hidden sm:flex items-center gap-1 text-sm text-[#1E3A5F] font-semibold hover:gap-2 transition-all"
          >
            View all <span>→</span>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((s) => (
            <ScholarshipCard key={s.id} scholarship={s} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/scholarships" className="btn-ghost inline-flex items-center gap-2">
            View all scholarships →
          </Link>
        </div>
      </div>
    </section>
  )
}
