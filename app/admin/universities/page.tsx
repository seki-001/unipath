import Link from 'next/link'
import { Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import UniversitiesAdminTable from './UniversitiesAdminTable'

export const revalidate = 0

export default async function AdminUniversitiesPage() {
  const supabase = createClient()
  const { data: universities = [] } = supabase
    ? await supabase
        .from('universities')
        .select('id, name, slug, country, city, tuition_min, tuition_max, language, featured, created_at')
        .order('name', { ascending: true })
    : { data: [] }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-display text-2xl text-[#0D0D0D]">Universities</h1>
          <p className="text-sm text-[#9CA3AF] mt-1">{universities?.length ?? 0} total</p>
        </div>
        <Link
          href="/admin/universities/new"
          className="inline-flex items-center gap-2 bg-[#1E3A5F] text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={15} />
          Add University
        </Link>
      </div>

      <UniversitiesAdminTable universities={universities ?? []} />
    </div>
  )
}
