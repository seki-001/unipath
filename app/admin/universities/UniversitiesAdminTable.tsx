'use client'

import { useState } from 'react'
import { createBrowserClient } from '@/lib/supabase'
import AdminTable, { type Column } from '@/components/admin/AdminTable'
import { formatTuition, countryFlagEmoji } from '@/lib/utils/formatting'
import { Search } from 'lucide-react'

interface UniversityRow {
  id: string
  name: string
  slug: string
  country: string
  city: string | null
  tuition_min: number | null
  tuition_max: number | null
  language: string | null
  featured: boolean
  created_at: string
}

const columns: Column<UniversityRow>[] = [
  {
    key: 'name',
    label: 'University',
    render: (row) => (
      <div>
        <p className="font-medium text-[#0D0D0D]">{row.name}</p>
        <p className="text-xs text-[#9CA3AF]">{row.slug}</p>
      </div>
    ),
  },
  {
    key: 'country',
    label: 'Country',
    render: (row) => (
      <span className="flex items-center gap-1.5">
        <span>{countryFlagEmoji(row.country)}</span>
        <span>{row.country}</span>
      </span>
    ),
  },
  { key: 'city', label: 'City' },
  {
    key: 'tuition',
    label: 'Tuition',
    render: (row) => (
      <span className="text-[#F59E0B] font-medium">
        {formatTuition(row.tuition_min, row.tuition_max)}
      </span>
    ),
  },
  { key: 'language', label: 'Language' },
  {
    key: 'featured',
    label: 'Featured',
    render: (row) => (
      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${row.featured ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
        {row.featured ? 'Yes' : 'No'}
      </span>
    ),
  },
]

export default function UniversitiesAdminTable({ universities }: { universities: UniversityRow[] }) {
  const [search, setSearch] = useState('')

  const filtered = universities.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.country.toLowerCase().includes(search.toLowerCase()) ||
    (u.city ?? '').toLowerCase().includes(search.toLowerCase())
  )

  async function handleDelete(id: string) {
    const supabase = createBrowserClient()
    const { error } = await supabase.from('universities').delete().eq('id', id)
    if (error) throw error
  }

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
        <input
          type="text"
          placeholder="Search universities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F] transition-all"
        />
      </div>

      <p className="text-xs text-[#9CA3AF]">{filtered.length} results</p>

      <AdminTable
        data={filtered}
        columns={columns}
        editHref={(row) => `/admin/universities/${row.id}`}
        viewHref={(row) => `/universities/${row.slug}`}
        onDelete={handleDelete}
        emptyMessage="No universities found."
      />
    </div>
  )
}
