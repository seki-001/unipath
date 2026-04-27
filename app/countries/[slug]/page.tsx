import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getCountry, getCountrySlugs } from '@/lib/queries/countries'
import { getUniversitiesByCountry } from '@/lib/queries/universities'
import { getScholarships } from '@/lib/queries/scholarships'
import { countryFlagEmoji, formatTuition } from '@/lib/utils/formatting'
import UniversityCard from '@/components/universities/UniversityCard'
import ScholarshipCard from '@/components/scholarships/ScholarshipCard'
import AdSlot from '@/components/shared/AdSlot'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export const revalidate = 86400

export async function generateStaticParams() {
  const slugs = await getCountrySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const country = await getCountry(params.slug)
  if (!country) return {}
  return {
    title: `Study in ${country.name} — Universities & Scholarships | UniPathAfrica`,
    description: `${country.university_count} universities in ${country.name}. Average tuition ${formatTuition(country.avg_tuition_min, country.avg_tuition_max)}. Complete guide for African students — visa, costs, scholarships.`,
  }
}

export default async function CountryPage({ params }: { params: { slug: string } }) {
  const country = await getCountry(params.slug)
  if (!country) notFound()

  const [universities, allScholarships] = await Promise.all([
    getUniversitiesByCountry(country.name).catch(() => []),
    getScholarships().catch(() => []),
  ])

  const countryScholarships = allScholarships.filter(
    (s) => s.country.toLowerCase() === country.name.toLowerCase()
  )

  const flag = countryFlagEmoji(country.name)
  const tuition = formatTuition(country.avg_tuition_min, country.avg_tuition_max)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://unipathafrica.com' },
      { '@type': 'ListItem', position: 2, name: 'Countries', item: 'https://unipathafrica.com/countries' },
      { '@type': 'ListItem', position: 3, name: country.name, item: `https://unipathafrica.com/countries/${country.slug}` },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How much does it cost to study in ${country.name} as an African student?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Average tuition in ${country.name} is ${tuition}. ${country.cost_of_living ? `Cost of living is ${country.cost_of_living}.` : ''}`,
        },
      },
      {
        '@type': 'Question',
        name: `Do I need a visa to study in ${country.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: country.visa_info ?? `African students typically require a student visa to study in ${country.name}. Contact the ${country.name} embassy in your country for specific requirements.`,
        },
      },
      {
        '@type': 'Question',
        name: `What language is used for instruction in ${country.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: country.language ? `The primary language of instruction in ${country.name} is ${country.language}.` : `Check individual universities in ${country.name} for language requirements.`,
        },
      },
      {
        '@type': 'Question',
        name: `Are there scholarships to study in ${country.name} for African students?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: countryScholarships.length > 0
            ? `Yes — ${countryScholarships.map(s => s.name).join(', ')} are available for African students wishing to study in ${country.name}.`
            : `Check our scholarships page for funding opportunities in ${country.name}.`,
        },
      },
    ],
  }

  const costTableData = [
    { item: 'Average Tuition', cost: tuition },
    { item: 'Cost of Living', cost: country.cost_of_living ?? 'Varies by city' },
    { item: 'Language', cost: country.language ?? 'See universities' },
    { item: 'Visa Required', cost: 'Yes (Student Visa)' },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="page-transition">
        {/* Breadcrumb */}
        <div className="container-page pt-6 pb-2">
          <nav className="text-sm text-[#9CA3AF]">
            <Link href="/" className="hover:text-[#1E3A5F]">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/countries" className="hover:text-[#1E3A5F]">Countries</Link>
            <span className="mx-2">›</span>
            <span className="text-[#0D0D0D]">{country.name}</span>
          </nav>
        </div>

        {/* Hero */}
        <div className="bg-[#1E3A5F]/10 border-b border-[#1E3A5F]/10">
          <div className="container-page py-14 text-center">
            <div className="text-7xl mb-4">{flag}</div>
            <h1 className="heading-display text-4xl sm:text-5xl text-[#1E3A5F] mb-3">
              Study in {country.name}
            </h1>
            <p className="text-[#4B5563] mb-6">
              <span className="font-semibold">{universities.length}</span> Universities
              {countryScholarships.length > 0 && (
                <> · <span className="font-semibold">{countryScholarships.length}</span> Scholarships</>
              )}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 text-center shadow-sm">
                <div className="text-xs text-[#9CA3AF] uppercase tracking-wide mb-1">Avg Tuition</div>
                <div className="text-sm font-semibold text-[#F59E0B]">{tuition}</div>
              </div>
              {country.language && (
                <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 text-center shadow-sm">
                  <div className="text-xs text-[#9CA3AF] uppercase tracking-wide mb-1">Language</div>
                  <div className="text-sm font-semibold text-[#0D0D0D]">{country.language}</div>
                </div>
              )}
              {country.cost_of_living && (
                <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 text-center shadow-sm">
                  <div className="text-xs text-[#9CA3AF] uppercase tracking-wide mb-1">Cost of Living</div>
                  <div className="text-sm font-semibold text-[#0D0D0D]">{country.cost_of_living}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="container-page py-12 space-y-16">
          {/* Why Study Here */}
          {country.description && (
            <section>
              <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">
                Why Study in {country.name}?
              </h2>
              <p className="text-[#4B5563] leading-relaxed max-w-3xl">{country.description}</p>
            </section>
          )}

          {/* Universities */}
          {universities.length > 0 && (
            <section>
              <div className="flex items-end justify-between mb-6">
                <h2 className="heading-display text-2xl text-[#0D0D0D]">
                  Universities in {country.name}
                </h2>
                <Link href={`/universities?country=${encodeURIComponent(country.name)}`} className="text-sm text-[#1E3A5F] font-semibold hover:underline">
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {universities.slice(0, 6).map((u) => (
                  <UniversityCard key={u.id} university={u} />
                ))}
              </div>
            </section>
          )}

          {/* Scholarships */}
          {countryScholarships.length > 0 && (
            <section>
              <h2 className="heading-display text-2xl text-[#0D0D0D] mb-6">
                Scholarships for {country.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {countryScholarships.slice(0, 3).map((s) => (
                  <ScholarshipCard key={s.id} scholarship={s} />
                ))}
              </div>
            </section>
          )}

          {/* Cost Snapshot */}
          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-6">
              Cost of Living Snapshot
            </h2>
            <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-card max-w-xl">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">Item</th>
                    <th className="text-right px-5 py-3 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">Estimate</th>
                  </tr>
                </thead>
                <tbody>
                  {costTableData.map((row, i) => (
                    <tr key={i} className={i < costTableData.length - 1 ? 'border-b border-gray-50' : ''}>
                      <td className="px-5 py-3 text-[#4B5563]">{row.item}</td>
                      <td className="px-5 py-3 text-right font-medium text-[#0D0D0D]">{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#9CA3AF] mt-3">*Estimates only. Always verify with official sources.</p>
          </section>

          {/* Ad Slot */}
          <div className="flex justify-center">
            <AdSlot slot="9988776655" size="leaderboard" />
          </div>

          {/* SEO Section */}
          <section>
            <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">
              How to Study in {country.name} as an African Student
            </h2>
            <p className="text-[#4B5563] leading-relaxed max-w-3xl mb-8">
              {country.name} is a popular study destination for African students.
              {country.language && ` With ${country.language} as the primary language of instruction,`}
              {' '}students from Kenya, Nigeria, Ghana, South Africa, Ethiopia, and across Africa have built
              successful careers after studying here.
              {country.avg_tuition_min !== null && ` Average tuition starts from $${country.avg_tuition_min.toLocaleString()} per year.`}
            </p>

            <Accordion className="space-y-2 max-w-3xl">
              <AccordionItem value="q1" className="border border-gray-100 rounded-xl px-4">
                <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                  How much does it cost to study in {country.name}?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#4B5563]">
                  Average tuition in {country.name} is {tuition} per year.
                  {country.cost_of_living && ` Cost of living is ${country.cost_of_living}.`}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q2" className="border border-gray-100 rounded-xl px-4">
                <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                  Do I need a visa to study in {country.name}?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#4B5563]">
                  {country.visa_info ?? `Yes, African students generally require a student visa. Contact the ${country.name} embassy in your country for requirements and processing times.`}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q3" className="border border-gray-100 rounded-xl px-4">
                <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                  What language is used for instruction in {country.name}?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#4B5563]">
                  {country.language ? `The primary language of instruction is ${country.language}. Many universities also offer English-taught programs.` : `Check individual university pages for language of instruction.`}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q4" className="border border-gray-100 rounded-xl px-4">
                <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                  Are there scholarships to study in {country.name}?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#4B5563]">
                  {countryScholarships.length > 0
                    ? `Yes — ${countryScholarships.map(s => s.name).join(', ')} are available.`
                    : `Browse our scholarships page for funding opportunities across all destinations.`}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </div>
    </>
  )
}
