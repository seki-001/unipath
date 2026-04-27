import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getUniversity, getUniversitySlugs, getUniversitiesByCountry } from '@/lib/queries/universities'
import { countryFlagEmoji, formatTuition } from '@/lib/utils/formatting'
import TagBadge from '@/components/shared/TagBadge'
import UniversityCard from '@/components/universities/UniversityCard'
import AdSlot from '@/components/shared/AdSlot'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Globe, ExternalLink, Calendar, DollarSign, BookOpen, MapPin } from 'lucide-react'

export const revalidate = 86400

export async function generateStaticParams() {
  const slugs = await getUniversitySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const university = await getUniversity(params.slug)
  if (!university) return {}
  const programs = university.programs?.slice(0, 3).join(', ') ?? ''
  return {
    title: `${university.name} — Tuition, Programs & Apply | UniPathAfrica`,
    description: `Study at ${university.name} in ${university.city ?? ''}, ${university.country}. Tuition from $${university.tuition_min ?? 0}/year. Programs: ${programs}. Full guide for African students.`,
    openGraph: {
      title: `${university.name} — UniPathAfrica`,
      description: `Study at ${university.name} in ${university.country}.`,
    },
  }
}

export default async function UniversityPage({ params }: { params: { slug: string } }) {
  const university = await getUniversity(params.slug)
  if (!university) notFound()

  const related = await getUniversitiesByCountry(university.country, university.slug).catch(() => [])
  const flag = countryFlagEmoji(university.country)
  const tuition = formatTuition(university.tuition_min, university.tuition_max)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://unipathafrica.com' },
      { '@type': 'ListItem', position: 2, name: 'Universities', item: 'https://unipathafrica.com/universities' },
      { '@type': 'ListItem', position: 3, name: university.name, item: `https://unipathafrica.com/universities/${university.slug}` },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How much does it cost to study at ${university.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Tuition at ${university.name} ranges from ${tuition} per year. Additional costs include application fees${university.application_fee ? ` ($${university.application_fee})` : ''} and living expenses.`,
        },
      },
      {
        '@type': 'Question',
        name: `What programs does ${university.name} offer?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: university.programs?.length
            ? `${university.name} offers programs including: ${university.programs.join(', ')}.`
            : `Contact ${university.name} directly for current program offerings.`,
        },
      },
      {
        '@type': 'Question',
        name: `When are the intake dates at ${university.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: university.intake_dates
            ? `${university.name} intake dates: ${university.intake_dates}.`
            : `Visit the official ${university.name} website for current intake date information.`,
        },
      },
      {
        '@type': 'Question',
        name: `Is ${university.name} accepting international students?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${university.name} in ${university.country} accepts international students including those from Africa. Check the official website for specific admission requirements.`,
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="page-transition">
        {/* Breadcrumb */}
        <div className="container-page pt-6 pb-2">
          <nav className="text-sm text-[#9CA3AF]">
            <Link href="/" className="hover:text-[#1E3A5F]">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/universities" className="hover:text-[#1E3A5F]">Universities</Link>
            <span className="mx-2">›</span>
            <span className="text-[#0D0D0D]">{university.name}</span>
          </nav>
        </div>

        {/* Hero */}
        <div className="bg-[#1E3A5F] text-white">
          <div className="container-page py-12">
            <div className="flex items-center gap-2 mb-3 text-blue-200 text-sm">
              <span className="text-2xl">{flag}</span>
              <span>{university.country}</span>
              {university.city && (
                <>
                  <span>·</span>
                  <MapPin size={14} />
                  <span>{university.city}</span>
                </>
              )}
            </div>

            <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-white mb-4 max-w-3xl">
              {university.name}
            </h1>

            <div className="flex flex-wrap gap-3 mb-8">
              <TagBadge variant="amber">{tuition}</TagBadge>
              {university.application_fee !== null && (
                <span className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs font-medium rounded-full px-3 py-1">
                  App fee: ${university.application_fee.toLocaleString()}
                </span>
              )}
              {university.language && (
                <span className="inline-flex items-center bg-white/10 text-white text-xs font-medium rounded-full px-3 py-1">
                  {university.language}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {university.application_link && (
                <a
                  href={university.application_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#F59E0B] text-[#0D0D0D] font-semibold px-6 py-3 rounded-lg text-sm hover:bg-amber-400 transition-colors"
                >
                  Apply Now
                  <ExternalLink size={14} />
                </a>
              )}
              {university.website && (
                <a
                  href={university.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/30 text-white font-medium px-6 py-3 rounded-lg text-sm hover:bg-white/10 transition-colors"
                >
                  <Globe size={14} />
                  Visit Website
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats Bar */}
        <div className="bg-white border-b border-gray-100 shadow-sm">
          <div className="container-page py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign size={20} className="mx-auto text-[#F59E0B] mb-1" />
                <div className="heading-display text-sm text-[#0D0D0D] font-semibold">{tuition}</div>
                <div className="text-xs text-[#9CA3AF]">Tuition / year</div>
              </div>
              <div className="text-center">
                <DollarSign size={20} className="mx-auto text-[#9CA3AF] mb-1" />
                <div className="heading-display text-sm text-[#0D0D0D] font-semibold">
                  {university.application_fee !== null ? `$${university.application_fee.toLocaleString()}` : 'N/A'}
                </div>
                <div className="text-xs text-[#9CA3AF]">Application Fee</div>
              </div>
              <div className="text-center">
                <Calendar size={20} className="mx-auto text-[#1E3A5F] mb-1" />
                <div className="heading-display text-sm text-[#0D0D0D] font-semibold">
                  {university.intake_dates ?? 'See website'}
                </div>
                <div className="text-xs text-[#9CA3AF]">Intake Dates</div>
              </div>
              <div className="text-center">
                <BookOpen size={20} className="mx-auto text-[#10B981] mb-1" />
                <div className="heading-display text-sm text-[#0D0D0D] font-semibold">
                  {university.programs?.length ?? 0}
                </div>
                <div className="text-xs text-[#9CA3AF]">Programs</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="container-page py-10">
          <div className="max-w-4xl">
            <Tabs defaultValue="overview">
              <TabsList className="mb-8 bg-gray-100 p-1 rounded-lg">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="programs">Programs</TabsTrigger>
                <TabsTrigger value="costs">Costs</TabsTrigger>
                <TabsTrigger value="apply">How to Apply</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="prose prose-gray max-w-none">
                  {university.description ? (
                    <p className="text-[#4B5563] leading-relaxed text-base">{university.description}</p>
                  ) : (
                    <p className="text-[#4B5563] leading-relaxed text-base">
                      {university.name} is located in {university.city ?? university.country}, {university.country}.
                      {university.language && ` Instruction is in ${university.language}.`}
                      {university.tuition_min !== null && ` Tuition ranges from ${tuition} per year.`}
                      {' '}This institution welcomes international students including those from across Africa.
                    </p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="programs">
                {university.programs && university.programs.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {university.programs.map((p) => (
                      <TagBadge key={p} variant="default" size="md">{p}</TagBadge>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#4B5563]">Visit the official university website for program details.</p>
                )}
              </TabsContent>

              <TabsContent value="costs">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
                      <div className="text-xs text-amber-600 font-semibold uppercase tracking-wide mb-1">Tuition Range</div>
                      <div className="heading-display text-2xl text-amber-700">{tuition}</div>
                      <div className="text-xs text-amber-600 mt-1">per academic year</div>
                    </div>
                    {university.application_fee !== null && (
                      <div className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                        <div className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Application Fee</div>
                        <div className="heading-display text-2xl text-gray-700">${university.application_fee.toLocaleString()}</div>
                        <div className="text-xs text-gray-500 mt-1">one-time fee</div>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#9CA3AF] mt-4">
                    *Tuition figures are estimates. Always verify with the official university website.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="apply">
                <div className="space-y-4">
                  <ol className="space-y-4">
                    {[
                      'Check the entry requirements on the official university website',
                      'Prepare your academic transcripts and certificates',
                      'Write your statement of purpose / personal statement',
                      'Gather letters of recommendation',
                      university.application_link ? `Submit your application via the official portal` : 'Submit your application via the university website',
                      'Pay the application fee (if applicable)',
                      'Wait for admission decision — typically 4–8 weeks',
                    ].map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#1E3A5F] text-white text-sm font-semibold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <span className="text-[#4B5563] pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                  {university.application_link && (
                    <div className="mt-6">
                      <a
                        href={university.application_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center gap-2"
                      >
                        Apply Now <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>

            {/* Ad Slot */}
            <div className="my-10">
              <AdSlot slot="1234567890" size="rectangle" />
            </div>

            {/* SEO Content Block */}
            <div className="mt-10 pt-10 border-t border-gray-100">
              <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">
                Studying at {university.name} as an African Student
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-8">
                {university.name} in {university.city ?? university.country}, {university.country} is a
                popular choice for African students looking to study abroad.
                {university.language && ` Courses are taught in ${university.language}.`}
                {university.tuition_min !== null && ` With tuition starting from $${university.tuition_min.toLocaleString()} per year,`}
                {' '}this institution offers an excellent opportunity to gain a globally recognized degree.
                African students from Kenya, Nigeria, Ghana, South Africa, and across the continent have
                successfully studied here.
              </p>

              {/* FAQ Accordion */}
              <Accordion className="space-y-2">
                <AccordionItem value="q1" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    How much does it cost to study at {university.name}?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    Tuition at {university.name} ranges from {tuition} per year.
                    {university.application_fee ? ` Application fee: $${university.application_fee.toLocaleString()}.` : ''}
                    {' '}Always verify current fees on the official university website.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="q2" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    What programs does {university.name} offer?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    {university.programs?.length
                      ? `${university.name} offers programs including: ${university.programs.join(', ')}.`
                      : `Visit the official ${university.name} website for current program offerings.`}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="q3" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    When are the intake dates at {university.name}?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    {university.intake_dates
                      ? `Intake dates: ${university.intake_dates}.`
                      : `Visit the official ${university.name} website for current intake information.`}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="q4" className="border border-gray-100 rounded-xl px-4">
                  <AccordionTrigger className="text-sm font-semibold text-[#0D0D0D] hover:no-underline">
                    Is {university.name} accepting international students?
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#4B5563]">
                    Yes, {university.name} accepts international students including those from Africa.
                    Check the official university website for specific admission requirements and visa information.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Related Universities */}
          {related.length > 0 && (
            <div className="mt-16 pt-10 border-t border-gray-100">
              <h2 className="heading-display text-2xl text-[#0D0D0D] mb-6">
                Other Universities in {university.country}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((u) => (
                  <UniversityCard key={u.id} university={u} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
