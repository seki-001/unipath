import Link from 'next/link'
import { Calculator, CheckCircle } from 'lucide-react'

const tools = [
  {
    href: '/tools/cost-calculator',
    icon: Calculator,
    title: 'Study Cost Calculator',
    description: 'Estimate your total study costs: tuition, living expenses, and more — by country and duration.',
    color: 'bg-[#1E3A5F]',
    cta: 'Calculate your budget →',
  },
  {
    href: '/tools/eligibility-checker',
    icon: CheckCircle,
    title: 'Scholarship Eligibility Checker',
    description: 'Find scholarships you qualify for based on your nationality, level, and destination country.',
    color: 'bg-[#10B981]',
    cta: 'Check eligibility →',
  },
]

export default function ToolsTeaser() {
  return (
    <section className="section-alt py-20">
      <div className="container-page">
        <div className="text-center mb-12">
          <p className="text-sm text-[#1E3A5F] font-semibold uppercase tracking-widest mb-2">
            Free Tools
          </p>
          <h2 className="heading-display text-3xl sm:text-4xl text-[#0D0D0D]">
            Plan Your Study Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="block group">
              <div className="card p-8 h-full flex flex-col">
                <div className={`${tool.color} w-12 h-12 rounded-xl flex items-center justify-center mb-5`}>
                  <tool.icon size={22} className="text-white" />
                </div>
                <h3 className="heading-display text-xl text-[#0D0D0D] mb-3">{tool.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed flex-1">{tool.description}</p>
                <span className="mt-5 text-sm text-[#1E3A5F] font-semibold group-hover:gap-2 transition-all">
                  {tool.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
