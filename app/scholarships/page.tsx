import type { Metadata } from 'next'
import { getScholarships } from '@/lib/queries/scholarships'
import ScholarshipGrid from '@/components/scholarships/ScholarshipGrid'

export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Fully Funded Scholarships for African Students',
  description:
    '10 fully funded scholarships for African students — DAAD, Chevening, Erasmus+, Mastercard Foundation, and more. Find your scholarship today.',
}

export default async function ScholarshipsPage() {
  const scholarships = await getScholarships().catch(() => [])

  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <nav className="text-sm text-[#9CA3AF] mb-4">
            <a href="/" className="hover:text-[#1E3A5F]">Home</a>
            <span className="mx-2">›</span>
            <span className="text-[#0D0D0D]">Scholarships</span>
          </nav>
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold rounded-full px-3 py-1">
              ✦ All Fully Funded
            </span>
          </div>
          <h1 className="heading-display text-4xl sm:text-5xl text-[#0D0D0D] mb-3">
            Scholarships for African Students
          </h1>
          <p className="text-[#4B5563] text-lg max-w-2xl">
            {scholarships.length} fully funded scholarships — covering tuition, living costs, and more.
          </p>
        </div>
      </div>

      <div className="container-page py-10">
        <ScholarshipGrid scholarships={scholarships} />
      </div>
    </div>
  )
}
