import Link from 'next/link'
import type { University } from '@/types'
import { formatTuition, countryFlagEmoji, truncatePrograms } from '@/lib/utils/formatting'
import TagBadge from '@/components/shared/TagBadge'
import { MapPin } from 'lucide-react'

interface UniversityCardProps {
  university: University
}

export default function UniversityCard({ university }: UniversityCardProps) {
  const flag = countryFlagEmoji(university.country)
  const { visible: visiblePrograms, extra } = truncatePrograms(university.programs, 3)
  const tuition = formatTuition(university.tuition_min, university.tuition_max)

  return (
    <Link href={`/universities/${university.slug}`} className="block group">
      <article className="card p-6 h-full flex flex-col">
        {/* Country */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-base">{flag}</span>
          <span className="text-xs text-[#9CA3AF] font-medium uppercase tracking-wide">
            {university.country}
          </span>
        </div>

        {/* Name */}
        <h3 className="heading-display text-[18px] text-[#1E3A5F] leading-tight mb-2 group-hover:text-[#162D4A] transition-colors">
          {university.name}
        </h3>

        {/* City */}
        {university.city && (
          <div className="flex items-center gap-1 text-xs text-[#9CA3AF] mb-4">
            <MapPin size={11} />
            <span>{university.city}</span>
          </div>
        )}

        {/* Programs */}
        {visiblePrograms.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 flex-1">
            {visiblePrograms.map((p) => (
              <TagBadge key={p} variant="default">{p}</TagBadge>
            ))}
            {extra > 0 && (
              <TagBadge variant="outline">+{extra} more</TagBadge>
            )}
          </div>
        )}

        {/* Footer row */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <TagBadge variant="amber">{tuition}</TagBadge>
            {university.language && (
              <TagBadge variant="outline">{university.language}</TagBadge>
            )}
          </div>
          <span className="text-xs text-[#1E3A5F] font-semibold group-hover:gap-2 transition-all">
            View →
          </span>
        </div>
      </article>
    </Link>
  )
}
