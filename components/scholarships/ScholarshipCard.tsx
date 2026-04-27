import Link from 'next/link'
import type { Scholarship } from '@/types'
import { countryFlagEmoji } from '@/lib/utils/formatting'
import TagBadge from '@/components/shared/TagBadge'

interface ScholarshipCardProps {
  scholarship: Scholarship
}

export default function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  const flag = countryFlagEmoji(scholarship.country)

  return (
    <Link href={`/scholarships/${scholarship.slug}`} className="block group">
      <article className="card p-6 h-full flex flex-col">
        {/* Top badges */}
        <div className="flex items-center gap-2 mb-3">
          <TagBadge variant="emerald">✦ Fully Funded</TagBadge>
          {scholarship.deadline && (
            <TagBadge variant="default">🗓 {scholarship.deadline}</TagBadge>
          )}
        </div>

        {/* Name */}
        <h3 className="heading-display text-[18px] text-[#1E3A5F] leading-tight mb-2 group-hover:text-[#162D4A] transition-colors flex-1">
          {scholarship.name}
        </h3>

        {/* Country */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-base">{flag}</span>
          <span className="text-sm text-[#4B5563]">{scholarship.country}</span>
        </div>

        {/* Eligibility */}
        {scholarship.eligibility && (
          <p className="text-sm text-[#9CA3AF] line-clamp-2 mb-4">
            {scholarship.eligibility}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
          {scholarship.target_students && (
            <TagBadge variant="navy">{scholarship.target_students}</TagBadge>
          )}
          <span className="text-xs text-[#1E3A5F] font-semibold ml-auto">
            View Details →
          </span>
        </div>
      </article>
    </Link>
  )
}
