import Link from 'next/link'
import { Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import ScholarshipsAdminTable from './ScholarshipsAdminTable'

export const revalidate = 0

export default async function AdminScholarshipsPage() {
  const supabase = createClient()
  const { data: scholarships = [] } = supabase
    ? await supabase
        .from('scholarships')
        .select('id, name, slug, country, funding_type, deadline, target_students, featured, created_at')
        .order('name', { ascending: true })
    : { data: [] }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-display text-2xl text-[#0D0D0D]">Scholarships</h1>
          <p className="text-sm text-[#9CA3AF] mt-1">{scholarships?.length ?? 0} total</p>
        </div>
        <Link
          href="/admin/scholarships/new"
          className="inline-flex items-center gap-2 bg-[#10B981] text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={15} />
          Add Scholarship
        </Link>
      </div>
      <ScholarshipsAdminTable scholarships={scholarships ?? []} />
    </div>
  )
}
