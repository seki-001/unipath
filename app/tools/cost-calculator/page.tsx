import type { Metadata } from 'next'
import CostCalculatorClient from './CostCalculatorClient'

export const metadata: Metadata = {
  title: 'Study Cost Calculator — Estimate Your Total Study Budget',
  description: 'Calculate the total cost of studying abroad — tuition + living costs by country and duration. Free tool for African students.',
}

export default function CostCalculatorPage() {
  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <p className="text-sm text-[#1E3A5F] font-semibold uppercase tracking-widest mb-2">Free Tool</p>
          <h1 className="heading-display text-4xl sm:text-5xl text-[#0D0D0D] mb-3">
            Study Cost Calculator
          </h1>
          <p className="text-[#4B5563] text-lg max-w-xl">
            Estimate your total study budget — tuition, living costs, and more.
          </p>
        </div>
      </div>
      <div className="container-page py-12">
        <CostCalculatorClient />
      </div>
    </div>
  )
}
