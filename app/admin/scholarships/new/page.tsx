import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import ScholarshipForm from '@/components/admin/ScholarshipForm'

export default function NewScholarshipPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/scholarships" className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-[#1E3A5F] mb-4">
          <ChevronLeft size={14} /> Back to Scholarships
        </Link>
        <h1 className="heading-display text-2xl text-[#0D0D0D]">Add Scholarship</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">Fill in the details — the page will be auto-generated at /scholarships/[slug]</p>
      </div>
      <ScholarshipForm mode="create" />
    </div>
  )
}
