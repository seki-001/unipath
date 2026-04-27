import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, ExternalLink } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import ScholarshipForm from '@/components/admin/ScholarshipForm'

export const revalidate = 0

export default async function EditScholarshipPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  if (!supabase) notFound()

  const { data: scholarship } = await supabase
    .from('scholarships')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!scholarship) notFound()

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/scholarships" className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-[#1E3A5F] mb-4">
          <ChevronLeft size={14} /> Back to Scholarships
        </Link>
        <div className="flex items-center gap-3">
          <h1 className="heading-display text-2xl text-[#0D0D0D]">Edit: {scholarship.name}</h1>
          <a
            href={`/scholarships/${scholarship.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1 text-xs text-[#1E3A5F] border border-[#1E3A5F]/30 rounded-full px-3 py-1 hover:bg-blue-50 transition-colors"
          >
            <ExternalLink size={11} /> View live
          </a>
        </div>
      </div>
      <ScholarshipForm initialData={scholarship} mode="edit" />
    </div>
  )
}
