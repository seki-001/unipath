'use client'

import { useState, useMemo } from 'react'
import type { University, UniversityFilters } from '@/types'
import UniversityCard from './UniversityCard'
import UniversityFiltersPanel from './UniversityFilters'
import AdSlot from '@/components/shared/AdSlot'

interface UniversityGridProps {
  universities: University[]
}

function getFilterOptions(universities: University[]) {
  const countryCounts: Record<string, number> = {}
  const languageCounts: Record<string, number> = {}
  const programCounts: Record<string, number> = {}

  for (const u of universities) {
    if (u.country) countryCounts[u.country] = (countryCounts[u.country] || 0) + 1
    if (u.language) languageCounts[u.language] = (languageCounts[u.language] || 0) + 1
    if (u.programs) {
      for (const p of u.programs) {
        programCounts[p] = (programCounts[p] || 0) + 1
      }
    }
  }

  return {
    countryOptions: Object.entries(countryCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, count })),
    languageOptions: Object.entries(languageCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, count })),
    programOptions: Object.entries(programCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, count })),
  }
}

export default function UniversityGrid({ universities }: UniversityGridProps) {
  const [filters, setFilters] = useState<UniversityFilters>({
    search: '',
    countries: [],
    tuitionRange: null,
    languages: [],
    programs: [],
  })

  const { countryOptions, languageOptions, programOptions } = useMemo(
    () => getFilterOptions(universities),
    [universities]
  )

  const filtered = useMemo(() => {
    return universities.filter((u) => {
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (!u.name.toLowerCase().includes(q) && !u.country.toLowerCase().includes(q) && !(u.city ?? '').toLowerCase().includes(q)) {
          return false
        }
      }
      if (filters.countries.length > 0 && !filters.countries.includes(u.country)) return false
      if (filters.languages.length > 0 && (!u.language || !filters.languages.includes(u.language))) return false
      if (filters.tuitionRange) {
        const min = u.tuition_min ?? 0
        if (filters.tuitionRange === 'free' && min >= 3000) return false
        if (filters.tuitionRange === 'budget' && (min < 3000 || min > 8000)) return false
        if (filters.tuitionRange === 'standard' && min < 8000) return false
      }
      if (filters.programs.length > 0) {
        if (!u.programs || !filters.programs.some((p) => u.programs!.includes(p))) return false
      }
      return true
    })
  }, [universities, filters])

  return (
    <div className="flex gap-8 items-start">
      <UniversityFiltersPanel
        filters={filters}
        onChange={setFilters}
        countryOptions={countryOptions}
        languageOptions={languageOptions}
        programOptions={programOptions}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#4B5563]">
            <span className="font-semibold text-[#0D0D0D]">{filtered.length}</span> universities found
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="heading-display text-xl text-[#0D0D0D] mb-2">No universities found</h3>
            <p className="text-[#4B5563] text-sm">Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((uni, idx) => (
                <>
                  <UniversityCard key={uni.id} university={uni} />
                  {idx === 5 && (
                    <div key="ad-slot" className="col-span-full flex justify-center my-2">
                      <AdSlot slot="5678901234" size="rectangle" />
                    </div>
                  )}
                </>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
