'use client'

import { createBrowserClient } from '@/lib/supabase'
import AdminTable, { type Column } from '@/components/admin/AdminTable'
import { countryFlagEmoji, formatTuition } from '@/lib/utils/formatting'
import type { Country } from '@/types'

const columns: Column<Country>[] = [
  {
    key: 'name',
    label: 'Country',
    render: (row) => (
      <span className="flex items-center gap-2 font-medium text-[#0D0D0D]">
        <span className="text-lg">{countryFlagEmoji(row.name)}</span>
        {row.name}
      </span>
    ),
  },
  {
    key: 'tuition',
    label: 'Avg Tuition',
    render: (row) => (
      <span className="text-[#F59E0B] font-medium text-xs">
        {formatTuition(row.avg_tuition_min, row.avg_tuition_max)}
      </span>
    ),
  },
  { key: 'language', label: 'Language' },
  { key: 'cost_of_living', label: 'Cost of Living' },
  {
    key: 'university_count',
    label: 'Unis',
    render: (row) => <span className="font-semibold text-[#0D0D0D]">{row.university_count}</span>,
  },
  {
    key: 'scholarship_count',
    label: 'Scholarships',
    render: (row) => <span className="font-semibold text-[#10B981]">{row.scholarship_count}</span>,
  },
]

export default function CountriesAdminTable({ countries }: { countries: Country[] }) {
  async function handleDelete(id: string) {
    const supabase = createBrowserClient()
    const { error } = await supabase.from('countries').delete().eq('id', id)
    if (error) throw error
  }

  return (
    <AdminTable
      data={countries}
      columns={columns}
      editHref={(row) => `/admin/countries/${row.id}`}
      viewHref={(row) => `/countries/${row.slug}`}
      onDelete={handleDelete}
      emptyMessage="No countries yet. Add one to create country landing pages."
    />
  )
}
