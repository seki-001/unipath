'use client'

import { useState } from 'react'
import clsx from 'clsx'

const destinationData: Record<string, { tuitionMin: number; tuitionMax: number; livingPerYear: number; currency: string }> = {
  'Germany': { tuitionMin: 0, tuitionMax: 3000, livingPerYear: 9600, currency: 'EUR' },
  'Norway': { tuitionMin: 0, tuitionMax: 2000, livingPerYear: 14400, currency: 'NOK' },
  'Canada': { tuitionMin: 6000, tuitionMax: 15000, livingPerYear: 12000, currency: 'CAD' },
  'Finland': { tuitionMin: 8000, tuitionMax: 18000, livingPerYear: 9600, currency: 'EUR' },
  'Netherlands': { tuitionMin: 8000, tuitionMax: 18000, livingPerYear: 12000, currency: 'EUR' },
  'United Kingdom': { tuitionMin: 12000, tuitionMax: 25000, livingPerYear: 15600, currency: 'GBP' },
  'Australia': { tuitionMin: 15000, tuitionMax: 30000, livingPerYear: 14400, currency: 'AUD' },
  'Turkey': { tuitionMin: 500, tuitionMax: 4000, livingPerYear: 4800, currency: 'USD' },
  'Poland': { tuitionMin: 2000, tuitionMax: 5000, livingPerYear: 7200, currency: 'PLN' },
  'Portugal': { tuitionMin: 1000, tuitionMax: 5000, livingPerYear: 8400, currency: 'EUR' },
  'Kenya': { tuitionMin: 1000, tuitionMax: 5000, livingPerYear: 3600, currency: 'USD' },
  'South Africa': { tuitionMin: 3000, tuitionMax: 10000, livingPerYear: 4800, currency: 'USD' },
}

const durations = [1, 2, 3, 4]

type Step = 1 | 2 | 3

export default function CostCalculatorClient() {
  const [step, setStep] = useState<Step>(1)
  const [country, setCountry] = useState('')
  const [duration, setDuration] = useState(0)

  const data = country ? destinationData[country] : null

  const totalTuitionMin = data ? data.tuitionMin * duration : 0
  const totalTuitionMax = data ? data.tuitionMax * duration : 0
  const totalLiving = data ? data.livingPerYear * duration : 0
  const totalMin = totalTuitionMin + totalLiving
  const totalMax = totalTuitionMax + totalLiving

  const reset = () => { setStep(1); setCountry(''); setDuration(0) }

  return (
    <div className="max-w-xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-10">
        {([1, 2, 3] as Step[]).map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={clsx(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
              step >= s ? 'bg-[#1E3A5F] text-white' : 'bg-gray-100 text-[#9CA3AF]'
            )}>
              {s}
            </div>
            {s < 3 && <div className={clsx('h-px flex-1 min-w-[40px] transition-all', step > s ? 'bg-[#1E3A5F]' : 'bg-gray-200')} />}
          </div>
        ))}
      </div>

      {/* Step 1: Country */}
      {step === 1 && (
        <div>
          <h2 className="heading-display text-2xl text-[#0D0D0D] mb-2">Where do you want to study?</h2>
          <p className="text-[#4B5563] text-sm mb-6">Select your destination country.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.keys(destinationData).map((c) => (
              <button
                key={c}
                onClick={() => { setCountry(c); setStep(2) }}
                className={clsx(
                  'p-4 rounded-xl border text-sm font-medium text-left transition-all',
                  country === c
                    ? 'border-[#1E3A5F] bg-[#1E3A5F]/5 text-[#1E3A5F]'
                    : 'border-gray-200 hover:border-[#1E3A5F]/40 hover:bg-gray-50'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Duration */}
      {step === 2 && (
        <div>
          <h2 className="heading-display text-2xl text-[#0D0D0D] mb-2">How long is your program?</h2>
          <p className="text-[#4B5563] text-sm mb-6">Select duration in years.</p>
          <div className="grid grid-cols-4 gap-3 mb-8">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => { setDuration(d); setStep(3) }}
                className={clsx(
                  'p-5 rounded-xl border text-center transition-all',
                  duration === d
                    ? 'border-[#1E3A5F] bg-[#1E3A5F]/5 text-[#1E3A5F]'
                    : 'border-gray-200 hover:border-[#1E3A5F]/40 hover:bg-gray-50'
                )}
              >
                <div className="heading-display text-2xl font-semibold text-[#0D0D0D]">{d}</div>
                <div className="text-xs text-[#9CA3AF] mt-1">{d === 1 ? 'year' : 'years'}</div>
              </button>
            ))}
          </div>
          <button onClick={() => setStep(1)} className="text-sm text-[#9CA3AF] hover:text-[#1E3A5F]">← Back</button>
        </div>
      )}

      {/* Step 3: Results */}
      {step === 3 && data && (
        <div>
          <h2 className="heading-display text-2xl text-[#0D0D0D] mb-2">Your Estimated Budget</h2>
          <p className="text-[#4B5563] text-sm mb-8">
            {duration}-year program in <strong>{country}</strong>
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
              <div className="text-xs text-amber-600 font-semibold uppercase tracking-wide mb-1">Tuition (Total)</div>
              <div className="heading-display text-2xl text-amber-700">
                ${totalTuitionMin.toLocaleString()} – ${totalTuitionMax.toLocaleString()}
              </div>
              <div className="text-xs text-amber-600 mt-1">
                {data.tuitionMin === 0 ? 'Near-free / semester fees only' : `$${data.tuitionMin.toLocaleString()}–$${data.tuitionMax.toLocaleString()} per year`}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
              <div className="text-xs text-[#1E3A5F] font-semibold uppercase tracking-wide mb-1">Living Costs (Total)</div>
              <div className="heading-display text-2xl text-[#1E3A5F]">
                ~${totalLiving.toLocaleString()}
              </div>
              <div className="text-xs text-[#1E3A5F]/70 mt-1">
                ~${data.livingPerYear.toLocaleString()} per year (accommodation, food, transport)
              </div>
            </div>

            <div className="bg-[#1E3A5F] rounded-xl p-6">
              <div className="text-xs text-blue-200 font-semibold uppercase tracking-wide mb-1">Total Estimated Budget</div>
              <div className="heading-display text-3xl text-white">
                ${totalMin.toLocaleString()} – ${totalMax.toLocaleString()}
              </div>
              <div className="text-xs text-blue-200 mt-1">Over {duration} {duration === 1 ? 'year' : 'years'} in {country}</div>
            </div>
          </div>

          <p className="text-xs text-[#9CA3AF] mb-6">
            *Estimates only. Actual costs vary by university and lifestyle. Always verify with official sources.
          </p>

          <div className="flex gap-3">
            <a href="/scholarships" className="btn-primary inline-flex items-center gap-2 text-sm">
              Find Scholarships for {country}
            </a>
            <button onClick={reset} className="btn-ghost text-sm">
              Recalculate
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
