'use client'

import { useState } from 'react'
import SearchBar from '@/components/shared/SearchBar'
import { countryFlagEmoji } from '@/lib/utils/formatting'
import type { UniversityFilters } from '@/types'
import { SlidersHorizontal, X } from 'lucide-react'

interface FilterOption {
  value: string
  count: number
}

interface UniversityFiltersProps {
  filters: UniversityFilters
  onChange: (filters: UniversityFilters) => void
  countryOptions: FilterOption[]
  languageOptions: FilterOption[]
  programOptions: FilterOption[]
}

const tuitionOptions: { value: UniversityFilters['tuitionRange']; label: string; sub: string }[] = [
  { value: 'free', label: 'Free / Near Free', sub: 'Under $3,000/yr' },
  { value: 'budget', label: 'Budget', sub: '$3,000–$8,000/yr' },
  { value: 'standard', label: 'Standard', sub: '$8,000+/yr' },
]

export default function UniversityFilters({
  filters,
  onChange,
  countryOptions,
  languageOptions,
  programOptions,
}: UniversityFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const hasActiveFilters =
    filters.search ||
    filters.countries.length > 0 ||
    filters.tuitionRange ||
    filters.languages.length > 0 ||
    filters.programs.length > 0

  const reset = () =>
    onChange({ search: '', countries: [], tuitionRange: null, languages: [], programs: [] })

  const toggleCountry = (c: string) => {
    const next = filters.countries.includes(c)
      ? filters.countries.filter((x) => x !== c)
      : [...filters.countries, c]
    onChange({ ...filters, countries: next })
  }

  const toggleLanguage = (l: string) => {
    const next = filters.languages.includes(l)
      ? filters.languages.filter((x) => x !== l)
      : [...filters.languages, l]
    onChange({ ...filters, languages: next })
  }

  const toggleProgram = (p: string) => {
    const next = filters.programs.includes(p)
      ? filters.programs.filter((x) => x !== p)
      : [...filters.programs, p]
    onChange({ ...filters, programs: next })
  }

  const panel = (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <SearchBar
          value={filters.search}
          onChange={(v) => onChange({ ...filters, search: v })}
          placeholder="Search universities..."
        />
      </div>

      {/* Country */}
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
              <span className="text-xs text-[#9CA3AF] bg-gray-100 rounded-full px-1.5 py-0.5">
                {opt.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Tuition Range */}
      <div>
        <h4 className="text-xs font-semibold text-[#0D0D0D] uppercase tracking-widest mb-3">Tuition Range</h4>
        <div className="space-y-2">
          {tuitionOptions.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="tuition"
                checked={filters.tuitionRange === opt.value}
                onChange={() =>
                  onChange({
                    ...filters,
                    tuitionRange: filters.tuitionRange === opt.value ? null : opt.value,
                  })
                }
                className="w-4 h-4 border-gray-300 text-[#1E3A5F] focus:ring-[#1E3A5F]"
              />
              <div className="flex-1">
                <span className="text-sm text-gray-700 block">{opt.label}</span>
                <span className="text-xs text-[#9CA3AF]">{opt.sub}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Language */}
      {languageOptions.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-[#0D0D0D] uppercase tracking-widest mb-3">Language</h4>
          <div className="space-y-2">
            {languageOptions.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.languages.includes(opt.value)}
                  onChange={() => toggleLanguage(opt.value)}
                  className="w-4 h-4 rounded border-gray-300 text-[#1E3A5F] focus:ring-[#1E3A5F]"
                />
                <span className="text-sm text-gray-700 group-hover:text-[#1E3A5F] flex-1 transition-colors">
                  {opt.value}
                </span>
                <span className="text-xs text-[#9CA3AF] bg-gray-100 rounded-full px-1.5 py-0.5">
                  {opt.count}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Programs */}
      {programOptions.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-[#0D0D0D] uppercase tracking-widest mb-3">Programs</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {programOptions.slice(0, 15).map((opt) => (
              <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.programs.includes(opt.value)}
                  onChange={() => toggleProgram(opt.value)}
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

      {/* Reset */}
      {hasActiveFilters && (
        <button
          onClick={reset}
          className="text-sm text-[#1E3A5F] hover:underline underline-offset-2 flex items-center gap-1"
        >
          <X size={12} />
          Reset all filters
        </button>
      )}
    </div>
  )

  return (
    <>
      {/* Mobile filter toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
        >
          <SlidersHorizontal size={16} />
          Filters
          {hasActiveFilters && (
            <span className="bg-[#1E3A5F] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {filters.countries.length + filters.languages.length + filters.programs.length + (filters.tuitionRange ? 1 : 0)}
            </span>
          )}
        </button>
        {mobileOpen && (
          <div className="mt-4 p-4 bg-white border border-gray-200 rounded-xl shadow-lg">
            {panel}
          </div>
        )}
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24 bg-white border border-gray-100 rounded-xl p-6 shadow-card">
          {panel}
        </div>
      </aside>
    </>
  )
}
