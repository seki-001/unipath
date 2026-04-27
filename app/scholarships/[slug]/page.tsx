import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getScholarship, getScholarshipSlugs, getRelatedScholarships } from '@/lib/queries/scholarships'
import { countryFlagEmoji } from '@/lib/utils/formatting'
import TagBadge from '@/components/shared/TagBadge'
import ScholarshipCard from '@/components/scholarships/ScholarshipCard'
import AdSlot from '@/components/shared/AdSlot'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ExternalLink, Calendar, Globe, Users } from 'lucide-react'

export const revalidate = 86400

export async function generateStaticParams() {
  const slugs = await getScholarshipSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const scholarship = await getScholarship(params.slug)
  if (!scholarship) return {}
  return {
    title: `${scholarship.name} — Eligibility & How to Apply | UniPathAfrica`,
    description: `${scholarship.name} for African students. ${scholarship.eligibility ?? ''} Deadline: ${scholarship.deadline ?? 'Rolling'}. Full application guide.`,
  }
}

export default async function ScholarshipPage({ params }: { params: { slug: string } }) {
  const scholarship = await getScholarship(params.slug)
  if (!scholarship) notFound()

  const related = await getRelatedScholarships(scholarship.country, scholarship.slug).catch(() => [])
  const flag = countryFlagEmoji(scholarship.country)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://unipathafrica.com' },
      { '@type': 'ListItem', position: 2, name: 'Scholarships', item: 'https://unipathafrica.com/scholarships' },
      { '@type': 'ListItem', position: 3, name: scholarship.name, item: `https://unipathafrica.com/scholarships/${scholarship.slug}` },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Who is eligible for the ${scholarship.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: scholarship.eligibility ?? `Visit the official ${scholarship.name} website for eligibility requirements.`,
        },
      },
      {
        '@type': 'Question',
        name: `What does the ${scholarship.name} cover?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: scholarship.amount ?? 'The scholarship is fully funded, covering tuition fees, living allowance, and other academic costs.',
        },
      },
      {
        '@type': 'Question',
        name: `What is the deadline for the ${scholarship.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: scholarship.deadline ? `The deadline is ${scholarship.deadline}.` : 'Check the official scholarship website for current deadline information.',
        },
      },
      {
        '@type': 'Question',
        name: `How do I apply for the ${scholarship.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: scholarship.application_link
            ? `Apply via the official portal at ${scholarship.application_link}. Prepare your academic records, statement of purpose, and letters of recommendation.`
            : 'Visit the official scholarship website and follow the application instructions provided.',
        },
      },
    ],
  }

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
            <Link href="/scholarships" className="hover:text-[#1E3A5F]">Scholarships</Link>
            <span className="mx-2">›</span>
            <span className="text-[#0D0D0D]">{scholarship.name}</span>
          </nav>
        </div>

        {/* Hero */}
        <div className="bg-[#10B981] text-white">
          <div className="container-page py-12">
            <div className="flex flex-wrap gap-2 mb-4">
              <TagBadge variant="default" size="md" className="bg-white/20 text-white border-white/30">
                ✦ Fully Funded
              </TagBadge>
              {scholarship.deadline && (
                <TagBadge variant="default" size="md" className="bg-white/20 text-white border-white/30">
                  🗓 Deadline: {scholarship.deadline}
                </TagBadge>
              )}
            </div>

            <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-white mb-4 max-w-3xl">
              {scholarship.name}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-emerald-100 text-sm mb-8">
              <span className="flex items-center gap-1.5">
                <span className="text-xl">{flag}</span>
                {scholarship.country}
              </span>
              {scholarship.target_students && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1.5">
                    <Users size={14} />
                    {scholarship.target_students}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {scholarship.application_link && (
                <a
                  href={scholarship.application_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#10B981] font-semibold px-6 py-3 rounded-lg text-sm hover:bg-emerald-50 transition-colors"
                >
                  Apply Now <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="container-page py-10">
          <div className="max-w-4xl">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-center">
                <div className="text-xs text-emerald-600 font-semibold uppercase tracking-wide mb-1">Funding</div>
                <div className="text-sm font-semibold text-emerald-700">{scholarship.amount ?? 'Fully Funded'}</div>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Type</div>
                <div className="text-sm font-semibold text-gray-700">{scholarship.funding_type ?? 'Full Scholarship'}</div>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-1 text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">
                  <Calendar size={11} /> Deadline
                </div>
                <div className="text-sm font-semibold text-gray-700">{scholarship.deadline ?? 'Rolling'}</div>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-1 text-xs text-blue-600 font-semibold uppercase tracking-wide mb-1">
                  <Globe size={11} /> Open To
                </div>
                <div className="text-sm font-semibold text-blue-700">{scholarship.target_students ?? 'All Africans'}</div>
              </div>
            </div>

            {/* Description */}
            {scholarship.description ? (
              <div className="mb-10">
                <h2 className="heading-display text-xl text-[#0D0D0D] mb-3">About this Scholarship</h2>
                <p className="text-[#4B5563] leading-relaxed">{scholarship.description}</p>
              </div>
            ) : (
              <div className="mb-10">
                <h2 className="heading-display text-xl text-[#0D0D0D] mb-3">About this Scholarship</h2>
                <p className="text-[#4B5563] leading-relaxed">
                  The {scholarship.name} is a prestigious fully-funded scholarship available to students
                  {scholarship.target_students ? ` targeting ${scholarship.target_students}` : ' from Africa'}.
                  {scholarship.eligibility && ` Eligibility: ${scholarship.eligibility}.`}
                  {scholarship.university && ` Administered by: ${scholarship.university}.`}
                </p>
              </div>
            )}

            {/* Eligibility */}
            {scholarship.eligibility && (
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 mb-10">
                <h3 className="heading-display text-base text-[#0D0D0D] mb-2">Eligibility Requirements</h3>
                <p className="text-sm text-[#4B5563]">{scholarship.eligibility}</p>
              </div>
            )}

            {/* How to Apply */}
            <div className="mb-10">
              <h2 className="heading-display text-xl text-[#0D0D0D] mb-5">How to Apply</h2>
              <ol className="space-y-4">
                {[
                  'Check that you meet all eligibility requirements',
                  'Prepare your academic transcripts and certificates',
                  'Write a compelling personal statement / motivation letter',
                  'Secure 2–3 strong letters of recommendation',
                  'Complete the online application form',
                  'Submit before the deadline — applications close promptly',
                ].map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#10B981] text-white text-sm font-semibold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-[#4B5563] pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              {scholarship.application_link && (
                <div className="mt-6">
                  <a
                    href={scholarship.application_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#10B981] text-white font-semibold px-6 py-3 rounded-lg text-sm hover:bg-emerald-600 transition-colors"
                  >
                    Apply Now <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>

            {/* Ad Slot */}
            <div className="my-10">
              <AdSlot slot="1122334455" size="rectangle" />
            </div>

            {/* FAQs */}
            <div className="mt-10 pt-10 border-t border-gray-100">
              <h2 className="heading-display text-2xl text-[#0D0D0D] mb-6">
                Frequently Asked Questions
              </h2>
              <Accordion className="space-y-2">
                <AccordionItem value="q1" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    Who is eligible for the {scholarship.name}?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    {scholarship.eligibility ?? `Visit the official ${scholarship.name} website for detailed eligibility requirements.`}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="q2" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    What does the {scholarship.name} cover?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    {scholarship.amount ?? 'Fully funded — covering tuition, living allowance, travel, and health insurance.'}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="q3" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    What is the deadline for the {scholarship.name}?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    {scholarship.deadline ? `The deadline is ${scholarship.deadline}.` : 'Check the official scholarship website for the current application deadline.'}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="q4" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    How do I apply for the {scholarship.name}?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    Prepare your academic records, personal statement, and letters of recommendation.
                    {scholarship.application_link ? ` Apply via the official portal.` : ' Visit the official website for application instructions.'}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-16 pt-10 border-t border-gray-100">
              <h2 className="heading-display text-2xl text-[#0D0D0D] mb-6">Related Scholarships</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((s) => (
                  <ScholarshipCard key={s.id} scholarship={s} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
