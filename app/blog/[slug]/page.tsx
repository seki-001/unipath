import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/blog-data'
import AdSlot from '@/components/shared/AdSlot'

export const revalidate = 86400

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  }
}

function renderMarkdown(content: string): string {
  return content
    .replace(/^## (.*$)/gm, '<h2 class="heading-display text-2xl text-[#0D0D0D] mt-10 mb-4">$1</h2>')
    .replace(/^### (.*$)/gm, '<h3 class="heading-display text-xl text-[#0D0D0D] mt-8 mb-3">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\| (.*) \|$/gm, (_match, row) => {
      const cells = row.split(' | ')
      return `<tr>${cells.map((c: string) => `<td class="border border-gray-200 px-3 py-2 text-sm">${c}</td>`).join('')}</tr>`
    })
    .replace(/^- (.*$)/gm, '<li class="mb-1 text-[#4B5563]">$1</li>')
    .replace(/^(\d+)\. (.*$)/gm, '<li class="mb-1 text-[#4B5563]"><strong>$1.</strong> $2</li>')
    .replace(/^---$/gm, '<hr class="border-gray-100 my-8">')
    .replace(/\n\n/g, '</p><p class="text-[#4B5563] leading-relaxed mb-4">')
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  const paragraphs = post.content.split('\n\n')
  const midpoint = Math.floor(paragraphs.length / 2)
  const firstHalf = paragraphs.slice(0, midpoint).join('\n\n')
  const secondHalf = paragraphs.slice(midpoint).join('\n\n')

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    publisher: {
      '@type': 'Organization',
      name: 'UniPathAfrica',
      url: 'https://unipathafrica.com',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />

      <div className="page-transition">
        {/* Breadcrumb */}
        <div className="container-page pt-6 pb-2">
          <nav className="text-sm text-[#9CA3AF]">
            <Link href="/" className="hover:text-[#1E3A5F]">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-[#1E3A5F]">Blog</Link>
            <span className="mx-2">›</span>
            <span className="text-[#0D0D0D] truncate max-w-xs inline-block">{post.title}</span>
          </nav>
        </div>

        {/* Header */}
        <div className="container-page py-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs text-[#10B981] font-semibold uppercase tracking-wide">{post.category}</span>
              <span className="text-xs text-[#9CA3AF]">·</span>
              <span className="text-xs text-[#9CA3AF]">{post.readingTime} min read</span>
              <span className="text-xs text-[#9CA3AF]">·</span>
              <span className="text-xs text-[#9CA3AF]">{post.publishedAt}</span>
            </div>
            <h1 className="heading-display text-3xl sm:text-4xl text-[#0D0D0D] leading-tight mb-4">
              {post.title}
            </h1>
            <p className="text-lg text-[#4B5563]">{post.excerpt}</p>
          </div>
        </div>

        {/* Content */}
        <div className="container-page pb-16">
          <div className="max-w-3xl">
            <div className="prose-custom">
              <div
                className="text-[#4B5563] leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: `<p class="text-[#4B5563] leading-relaxed mb-4">${renderMarkdown(firstHalf)}</p>`,
                }}
              />

              {/* Mid-article Ad */}
              <div className="my-10 flex justify-center">
                <AdSlot slot="6677889900" size="rectangle" />
              </div>

              <div
                className="text-[#4B5563] leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: `<p class="text-[#4B5563] leading-relaxed mb-4">${renderMarkdown(secondHalf)}</p>`,
                }}
              />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-gray-100">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs bg-gray-100 text-gray-600 rounded-full px-3 py-1">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="section-alt border-t border-gray-100 py-12">
            <div className="container-page">
              <h2 className="heading-display text-2xl text-[#0D0D0D] mb-6">More Resources</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
                {relatedPosts.map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="block group">
                    <div className="card p-5">
                      <div className="text-xs text-[#10B981] font-semibold uppercase tracking-wide mb-2">{p.category}</div>
                      <h3 className="text-base font-semibold text-[#0D0D0D] group-hover:text-[#1E3A5F] transition-colors mb-2">
                        {p.title}
                      </h3>
                      <p className="text-sm text-[#9CA3AF]">{p.readingTime} min read</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
