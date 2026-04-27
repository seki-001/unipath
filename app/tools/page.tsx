import type { Metadata } from 'next'
import Link from 'next/link'
import { Calculator, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free Tools for African Students — Cost Calculator & Eligibility Checker',
  description: 'Free tools to help African students plan their study abroad journey: cost calculator, eligibility checker, and more.',
}

const tools = [
  {
    href: '/tools/cost-calculator',
    icon: Calculator,
    title: 'Study Cost Calculator',
    description: 'Estimate your total study costs — tuition, living expenses, and more by country and duration.',
    color: 'bg-[#1E3A5F]',
    cta: 'Calculate your budget →',
  },
  {
    href: '/tools/eligibility-checker',
    icon: CheckCircle,
    title: 'Scholarship Eligibility Checker',
    description: 'Find scholarships you qualify for based on your nationality, qualification level, and destination.',
    color: 'bg-[#10B981]',
    cta: 'Check your eligibility →',
  },
]

export default function ToolsPage() {
  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <h1 className="heading-display text-4xl sm:text-5xl text-[#0D0D0D] mb-3">Free Tools</h1>
          <p className="text-[#4B5563] text-lg">Plan your study journey with our free tools.</p>
        </div>
      </div>
      <div className="container-page py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="block group">
              <div className="card p-8 h-full flex flex-col">
                <div className={`${tool.color} w-12 h-12 rounded-xl flex items-center justify-center mb-5`}>
                  <tool.icon size={22} className="text-white" />
                </div>
                <h2 className="heading-display text-xl text-[#0D0D0D] mb-3">{tool.title}</h2>
                <p className="text-sm text-[#4B5563] leading-relaxed flex-1">{tool.description}</p>
                <span className="mt-5 text-sm text-[#1E3A5F] font-semibold">{tool.cta}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
