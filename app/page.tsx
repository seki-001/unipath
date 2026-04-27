import type { Metadata } from 'next'
import { Suspense } from 'react'
import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import FeaturedUniversities from '@/components/home/FeaturedUniversities'
import FeaturedScholarships from '@/components/home/FeaturedScholarships'
import StudyByCountry from '@/components/home/StudyByCountry'
import ToolsTeaser from '@/components/home/ToolsTeaser'
import BlogTeaser from '@/components/home/BlogTeaser'
import { getFeaturedUniversities } from '@/lib/queries/universities'
import { getFeaturedScholarships } from '@/lib/queries/scholarships'
import { getCountries } from '@/lib/queries/countries'
import { blogPosts } from '@/lib/blog-data'
import { GridSkeleton } from '@/components/shared/LoadingSkeleton'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'UniPathAfrica — University & Scholarship Discovery for African Students',
  description:
    'Discover 47 universities and 10 fully-funded scholarships for African students. Compare tuition, programs, costs, and apply — free.',
  openGraph: {
    title: 'UniPathAfrica — University & Scholarship Discovery for African Students',
    description: 'The cleanest way for African students to discover universities and scholarships.',
    url: 'https://unipathafrica.com',
  },
}

export default async function HomePage() {
  const [universities, scholarships, countries] = await Promise.all([
    getFeaturedUniversities(6).catch(() => []),
    getFeaturedScholarships(3).catch(() => []),
    getCountries().catch(() => []),
  ])

  const featuredPosts = blogPosts.slice(0, 3)

  return (
    <div className="page-transition">
      <HeroSection />
      <StatsBar />

      <Suspense fallback={<div className="py-20 container-page"><GridSkeleton count={6} /></div>}>
        <FeaturedUniversities universities={universities} />
      </Suspense>

      <Suspense fallback={<div className="py-20 section-alt container-page"><GridSkeleton count={3} /></div>}>
        <FeaturedScholarships scholarships={scholarships} />
      </Suspense>

      <StudyByCountry countries={countries} />
      <ToolsTeaser />
      <BlogTeaser posts={featuredPosts} />
    </div>
  )
}
