'use client'

import { useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { ExternalLink } from 'lucide-react'

const qualificationLevels = ['High School / A-Levels', 'Bachelor\'s Degree', 'Master\'s Degree', 'PhD Candidate']

const africaRegions = [
  'East Africa (Kenya, Uganda, Tanzania, Rwanda, Ethiopia)',
  'West Africa (Nigeria, Ghana, Senegal, Côte d\'Ivoire)',
  'Southern Africa (South Africa, Zimbabwe, Zambia)',
  'North Africa (Egypt, Morocco, Tunisia)',
  'Central Africa (DRC, Cameroon, Congo)',
  'Any African Country',
]

const destinations = ['Germany', 'Canada', 'United Kingdom', 'Australia', 'United States', 'Norway', 'Netherlands', 'Any Country']

interface ScholarshipMatch {
  name: string
  slug: string
  description: string
  country: string
  badge: string
}

const scholarships: ScholarshipMatch[] = [
  {
    name: 'DAAD Scholarship',
    slug: 'daad-scholarship',
    description: 'German Academic Exchange Service — fully funded for postgraduate study in Germany.',
    country: 'Germany',
    badge: '🇩🇪 Germany',
  },
  {
    name: 'Chevening Scholarship',
    slug: 'chevening-scholarship',
    description: 'UK Government scholarship for future leaders — Masters in the UK.',
    country: 'United Kingdom',
    badge: '🇬🇧 United Kingdom',
  },
  {
    name: 'Erasmus+ Scholarship',
    slug: 'erasmus-scholarship',
    description: 'EU-funded exchange and study programme across Europe.',
    country: 'Europe',
    badge: '🇪🇺 Europe',
  },
  {
    name: 'Mastercard Foundation Scholarship',
    slug: 'mastercard-foundation-scholarship',
    description: 'Exclusively for African students — undergraduate and postgraduate at partner universities.',
    country: 'Various',
    badge: '🌍 Africa-Focused',
  },
  {
    name: 'Commonwealth Scholarship',
    slug: 'commonwealth-scholarship',
    description: 'Fully funded Masters and PhD for Commonwealth citizens.',
    country: 'United Kingdom',
    badge: '🇬🇧 United Kingdom',
  },
  {
    name: 'Fulbright Scholarship',
    slug: 'fulbright-scholarship',
    description: 'US Government scholarship for graduate study in the United States.',
    country: 'United States',
    badge: '🇺🇸 United States',
  },
  {
    name: 'Türkiye Bursları Scholarship',
    slug: 'turkiye-burslari-scholarship',
    description: 'Turkish Government scholarship — fully funded for undergraduate through PhD.',
    country: 'Turkey',
    badge: '🇹🇷 Turkey',
  },
  {
    name: 'Australia Awards',
    slug: 'australia-awards',
    description: 'Australian Government — postgraduate study for African development leaders.',
    country: 'Australia',
    badge: '🇦🇺 Australia',
  },
  {
    name: 'Swiss Government Excellence Scholarship',
    slug: 'swiss-government-excellence-scholarship',
    description: 'Fully funded postgraduate and research stays in Switzerland.',
    country: 'Switzerland',
    badge: '🇨🇭 Switzerland',
  },
  {
    name: 'Vanier Canada Graduate Scholarship',
    slug: 'vanier-canada-graduate-scholarship',
    description: 'Prestigious PhD scholarship at Canadian universities.',
    country: 'Canada',
    badge: '🇨🇦 Canada',
  },
]

function matchScholarships(qualification: string, destination: string): ScholarshipMatch[] {
  const isUndergrad = qualification === 'High School / A-Levels'
  const isPhD = qualification === 'PhD Candidate'

  return scholarships.filter((s) => {
    // Filter by destination
    if (destination !== 'Any Country') {
      if (s.country !== 'Various' && s.country !== 'Europe' && s.country !== destination) return false
    }
    // Filter by level — Mastercard is also for undergrads
    if (isUndergrad && s.name !== 'Mastercard Foundation Scholarship' && s.name !== 'Türkiye Bursları Scholarship') return false
    if (isPhD && ['Chevening Scholarship'].includes(s.name)) return false
    return true
  })
}

type Step = 1 | 2 | 3 | 'results'

export default function EligibilityCheckerClient() {
  const [step, setStep] = useState<Step>(1)
  const [qualification, setQualification] = useState('')
  const [destination, setDestination] = useState('')

  const matches = qualification && destination ? matchScholarships(qualification, destination) : []

  const reset = () => { setStep(1); setQualification(''); setDestination('') }

  return (
    <div className="max-w-xl mx-auto">
      {/* Progress */}
      {step !== 'results' && (
        <div className="flex items-center gap-2 mb-10">
          {([1, 2, 3] as (1 | 2 | 3)[]).map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
                (step as number) >= s ? 'bg-[#10B981] text-white' : 'bg-gray-100 text-[#9CA3AF]'
              )}>
                {s}
              </div>
              {s < 3 && <div className={clsx('h-px flex-1 min-w-[40px] transition-all', (step as number) > s ? 'bg-[#10B981]' : 'bg-gray-200')} />}
            </div>
          ))}
        </div>
      )}

      {/* Step 1: Qualification */}
      {step === 1 && (
        <div>
          <h2 className="heading-display text-2xl text-[#0D0D0D] mb-2">What is your highest qualification?</h2>
          <p className="text-[#4B5563] text-sm mb-6">This helps match you with relevant scholarship levels.</p>
          <div className="space-y-3">
            {qualificationLevels.map((q) => (
              <button
                key={q}
                onClick={() => { setQualification(q); setStep(2) }}
                className={clsx(
                  'w-full p-4 rounded-xl border text-left text-sm font-medium transition-all',
                  qualification === q
                    ? 'border-[#10B981] bg-emerald-50 text-[#10B981]'
                    : 'border-gray-200 hover:border-[#10B981]/40 hover:bg-gray-50'
                )}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Nationality */}
      {step === 2 && (
        <div>
          <h2 className="heading-display text-2xl text-[#0D0D0D] mb-2">Where are you from?</h2>
          <p className="text-[#4B5563] text-sm mb-6">Select your region in Africa.</p>
          <div className="space-y-3">
            {africaRegions.map((r) => (
              <button
                key={r}
                onClick={() => setStep(3)}
                className="w-full p-4 rounded-xl border border-gray-200 hover:border-[#10B981]/40 hover:bg-gray-50 text-left text-sm font-medium transition-all"
              >
                {r}
              </button>
            ))}
          </div>
          <button onClick={() => setStep(1)} className="mt-4 text-sm text-[#9CA3AF] hover:text-[#1E3A5F]">← Back</button>
        </div>
      )}

      {/* Step 3: Destination */}
      {step === 3 && (
        <div>
          <h2 className="heading-display text-2xl text-[#0D0D0D] mb-2">Where do you want to study?</h2>
          <p className="text-[#4B5563] text-sm mb-6">Select your preferred destination.</p>
          <div className="grid grid-cols-2 gap-3">
            {destinations.map((d) => (
              <button
                key={d}
                onClick={() => { setDestination(d); setStep('results') }}
                className={clsx(
                  'p-4 rounded-xl border text-sm font-medium text-left transition-all',
                  destination === d
                    ? 'border-[#10B981] bg-emerald-50 text-[#10B981]'
                    : 'border-gray-200 hover:border-[#10B981]/40 hover:bg-gray-50'
                )}
              >
                {d}
              </button>
            ))}
          </div>
          <button onClick={() => setStep(2)} className="mt-4 text-sm text-[#9CA3AF] hover:text-[#1E3A5F]">← Back</button>
        </div>
      )}

      {/* Results */}
      {step === 'results' && (
        <div>
          <h2 className="heading-display text-2xl text-[#0D0D0D] mb-2">
            {matches.length > 0 ? `${matches.length} Scholarships Match Your Profile` : 'No exact matches found'}
          </h2>
          <p className="text-[#4B5563] text-sm mb-8">
            Based on: <strong>{qualification}</strong> · destination: <strong>{destination}</strong>
          </p>

          {matches.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-[#4B5563] mb-4">Try selecting &quot;Any Country&quot; to see all available scholarships.</p>
              <Link href="/scholarships" className="btn-primary inline-flex items-center gap-2">
                Browse All Scholarships
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {matches.map((s) => (
                <div key={s.slug} className="card p-5 flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold text-[#10B981] bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5">
                        ✦ Fully Funded
                      </span>
                      <span className="text-xs text-[#9CA3AF]">{s.badge}</span>
                    </div>
                    <h3 className="font-semibold text-[#0D0D0D] mb-1">{s.name}</h3>
                    <p className="text-sm text-[#4B5563]">{s.description}</p>
                  </div>
                  <Link
                    href={`/scholarships/${s.slug}`}
                    className="flex-shrink-0 inline-flex items-center gap-1 text-xs text-[#1E3A5F] font-semibold hover:underline"
                  >
                    Apply <ExternalLink size={11} />
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex gap-3">
            <button onClick={reset} className="btn-ghost text-sm">
              Start Over
            </button>
            <Link href="/scholarships" className="btn-primary text-sm inline-flex items-center">
              View All Scholarships
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
