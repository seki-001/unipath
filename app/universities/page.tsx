import type { Metadata } from 'next'
import { getUniversities } from '@/lib/queries/universities'
import UniversityGrid from '@/components/universities/UniversityGrid'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Universities for African Students — Browse & Compare',
  description:
    'Browse 47 universities worldwide that African students can apply to. Filter by country, tuition range, language, and programs. Free guide.',
}

export default async function UniversitiesPage() {
  const universities = await getUniversities().catch(() => [])

  return (
    <div className="page-transition">
      {/* Header */}
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <nav className="text-sm text-[#9CA3AF] mb-4">
            <a href="/" className="hover:text-[#1E3A5F]">Home</a>
            <span className="mx-2">›</span>
            <span className="text-[#0D0D0D]">Universities</span>
          </nav>
          <h1 className="heading-display text-4xl sm:text-5xl text-[#0D0D0D] mb-3">
            Universities for African Students
          </h1>
          <p className="text-[#4B5563] text-lg max-w-2xl">
            {universities.length} universities worldwide — compare tuition, programs, and apply today.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="container-page py-10">
        <UniversityGrid universities={universities} />
      </div>
    </div>
  )
}
