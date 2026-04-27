import type { Metadata } from 'next'
import EligibilityCheckerClient from './EligibilityCheckerClient'

export const metadata: Metadata = {
  title: 'Scholarship Eligibility Checker — Find Scholarships You Qualify For',
  description: 'Check which fully-funded scholarships you qualify for based on your nationality, qualification level, and destination country. Free tool for African students.',
}

export default function EligibilityCheckerPage() {
  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <p className="text-sm text-[#10B981] font-semibold uppercase tracking-widest mb-2">Free Tool</p>
          <h1 className="heading-display text-4xl sm:text-5xl text-[#0D0D0D] mb-3">
            Eligibility Checker
          </h1>
          <p className="text-[#4B5563] text-lg max-w-xl">
            Find fully-funded scholarships you qualify for in 3 quick steps.
          </p>
        </div>
      </div>
      <div className="container-page py-12">
        <EligibilityCheckerClient />
      </div>
    </div>
  )
}
