'use client'

import { useState } from 'react'
import SearchBar from '@/components/shared/SearchBar'
import { countryFlagEmoji } from '@/lib/utils/formatting'
import type { ScholarshipFilters } from '@/types'
import { SlidersHorizontal, X } from 'lucide-react'

interface FilterOption {
  value: string
  count: number
}

interface ScholarshipFiltersProps {
  filters: ScholarshipFilters
  onChange: (filters: ScholarshipFilters) => void
  countryOptions: FilterOption[]
  targetOptions: FilterOption[]
}

export default function ScholarshipFiltersPanel({
  filters,
  onChange,
  countryOptions,
  targetOptions,
}: ScholarshipFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const hasActive =
    filters.search ||
    filters.countries.length > 0 ||
    filters.targetStudents.length > 0 ||
    filters.deadlineMonth

  const reset = () => onChange({ search: '', countries: [], targetStudents: [], deadlineMonth: null })

  const toggleCountry = (c: string) => {
    const next = filters.countries.includes(c)
      ? filters.countries.filter((x) => x !== c)
      : [...filters.countries, c]
    onChange({ ...filters, countries: next })
  }

  const toggleTarget = (t: string) => {
    const next = filters.targetStudents.includes(t)
      ? filters.targetStudents.filter((x) => x !== t)
      : [...filters.targetStudents, t]
    onChange({ ...filters, targetStudents: next })
  }

  const panel = (
    <div className="space-y-6">
      <SearchBar
        value={filters.search}
        onChange={(v) => onChange({ ...filters, search: v })}
        placeholder="Search scholarships..."
      />

      <div>
        <h4 className="text-xs font-semibold text-[#0D0D0D] uppercase tracking-widest mb-3">Country</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {countryOptions.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.countries.includes(opt.value)}
                onChange={() => toggleCountry(opt.value)}
                className="w-4 h-4 rounded border-gray-300 text-[#1E3A5F] focus:ring-[#1E3A5F]"
              />
              <span className="flex items-center gap-1.5 text-sm text-gray-700 group-hover:text-[#1E3A5F] transition-colors flex-1">
                <span>{countryFlagEmoji(opt.value)}</span>
                <span>{opt.value}</span>
              </span>
              <span className="text-xs text-[#9CA3AF] bg-gray-100 rounded-full px-1.5 py-0.5">{opt.count}</span>
            </label>
          ))}
        </div>
      </div>

      {targetOptions.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-[#0D0D0D] uppercase tracking-widest mb-3">Target Students</h4>
          <div className="space-y-2">
            {targetOptions.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.targetStudents.includes(opt.value)}
                  onChange={() => toggleTarget(opt.value)}
                  className="w-4 h-4 rounded border-gray-300 text-[#1E3A5F] focus:ring-[#1E3A5F]"
                />
                <span className="text-sm text-gray-700 group-hover:text-[#1E3A5F] flex-1 transition-colors">
                  {opt.value}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {hasActive && (
        <button onClick={reset} className="text-sm text-[#1E3A5F] hover:underline flex items-center gap-1">
          <X size={12} /> Reset filters
        </button>
      )}
    </div>
  )

  return (
    <>
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
        >
          <SlidersHorizontal size={16} />
          Filters
          {hasActive && (
            <span className="bg-[#1E3A5F] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {filters.countries.length + filters.targetStudents.length}
            </span>
          )}
        </button>
        {mobileOpen && (
          <div className="mt-4 p-4 bg-white border border-gray-200 rounded-xl shadow-lg">{panel}</div>
        )}
      </div>

      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24 bg-white border border-gray-100 rounded-xl p-6 shadow-card">
          {panel}
        </div>
      </aside>
    </>
  )
}
