import Link from 'next/link'
import { Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import CountriesAdminTable from './CountriesAdminTable'

export const revalidate = 0

export default async function AdminCountriesPage() {
  const supabase = createClient()
  const { data: countries = [] } = supabase
    ? await supabase.from('countries').select('*').order('name', { ascending: true })
    : { data: [] }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-display text-2xl text-[#0D0D0D]">Countries</h1>
          <p className="text-sm text-[#9CA3AF] mt-1">{countries?.length ?? 0} total</p>
        </div>
        <Link
          href="/admin/countries/new"
          className="inline-flex items-center gap-2 bg-[#F59E0B] text-[#0D0D0D] text-sm font-medium px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={15} />
          Add Country
        </Link>
      </div>
      <CountriesAdminTable countries={countries ?? []} />
    </div>
  )
}
