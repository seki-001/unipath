'use client'

import { useState, useMemo } from 'react'
import type { Scholarship, ScholarshipFilters } from '@/types'
import ScholarshipCard from './ScholarshipCard'
import ScholarshipFiltersPanel from './ScholarshipFilters'
import AdSlot from '@/components/shared/AdSlot'

interface ScholarshipGridProps {
  scholarships: Scholarship[]
}

function getFilterOptions(scholarships: Scholarship[]) {
  const countryCounts: Record<string, number> = {}
  const targetCounts: Record<string, number> = {}

  for (const s of scholarships) {
    if (s.country) countryCounts[s.country] = (countryCounts[s.country] || 0) + 1
    if (s.target_students) targetCounts[s.target_students] = (targetCounts[s.target_students] || 0) + 1
  }

  return {
    countryOptions: Object.entries(countryCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, count })),
    targetOptions: Object.entries(targetCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, count })),
  }
}

export default function ScholarshipGrid({ scholarships }: ScholarshipGridProps) {
  const [filters, setFilters] = useState<ScholarshipFilters>({
    search: '',
    countries: [],
    targetStudents: [],
    deadlineMonth: null,
  })

  const { countryOptions, targetOptions } = useMemo(
    () => getFilterOptions(scholarships),
    [scholarships]
  )

  const filtered = useMemo(() => {
    return scholarships.filter((s) => {
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (!s.name.toLowerCase().includes(q) && !s.country.toLowerCase().includes(q)) return false
      }
      if (filters.countries.length > 0 && !filters.countries.includes(s.country)) return false
      if (filters.targetStudents.length > 0 && (!s.target_students || !filters.targetStudents.includes(s.target_students))) return false
      return true
    })
  }, [scholarships, filters])

  return (
    <div className="flex gap-8 items-start">
      <ScholarshipFiltersPanel
        filters={filters}
        onChange={setFilters}
        countryOptions={countryOptions}
        targetOptions={targetOptions}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#4B5563]">
            <span className="font-semibold text-[#0D0D0D]">{filtered.length}</span> scholarships found
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="heading-display text-xl text-[#0D0D0D] mb-2">No scholarships found</h3>
            <p className="text-[#4B5563] text-sm">Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((s, idx) => (
              <>
                <ScholarshipCard key={s.id} scholarship={s} />
                {idx === 5 && (
                  <div key="ad" className="col-span-full flex justify-center my-2">
                    <AdSlot slot="0987654321" size="rectangle" />
                  </div>
                )}
              </>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
