import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'Study Abroad Blog — Guides for African Students',
  description: 'Expert guides for African students: scholarship applications, destination guides, visa processes, and more. Free resources from UniPathAfrica.',
}

export default function BlogPage() {
  return (
    <div className="page-transition">
      <div className="section-alt border-b border-gray-100 py-12">
        <div className="container-page">
          <h1 className="heading-display text-4xl sm:text-5xl text-[#0D0D0D] mb-3">Study Guides</h1>
          <p className="text-[#4B5563] text-lg">Expert resources for African students planning to study abroad.</p>
        </div>
      </div>

      <div className="container-page py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
              <article className="card p-6 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-[#10B981] font-semibold uppercase tracking-wide">{post.category}</span>
                  <span className="text-xs text-[#9CA3AF]">·</span>
                  <span className="text-xs text-[#9CA3AF]">{post.readingTime} min read</span>
                </div>
                <h2 className="heading-display text-lg text-[#0D0D0D] leading-snug mb-3 group-hover:text-[#1E3A5F] transition-colors flex-1">
                  {post.title}
                </h2>
                <p className="text-sm text-[#4B5563] line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                  <span className="text-xs text-[#9CA3AF]">{post.publishedAt}</span>
                  <span className="text-xs text-[#1E3A5F] font-semibold">Read →</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
