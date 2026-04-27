import Link from 'next/link'
import type { BlogPost } from '@/types'

interface BlogTeaserProps {
  posts: BlogPost[]
}

export default function BlogTeaser({ posts }: BlogTeaserProps) {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm text-[#1E3A5F] font-semibold uppercase tracking-widest mb-2">
              Study Guides
            </p>
            <h2 className="heading-display text-3xl sm:text-4xl text-[#0D0D0D]">
              Resources for African Students
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-1 text-sm text-[#1E3A5F] font-semibold hover:gap-2 transition-all"
          >
            View all <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
              <article className="card p-6 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-[#10B981] font-semibold uppercase tracking-wide">
                    {post.category}
                  </span>
                  <span className="text-xs text-[#9CA3AF]">·</span>
                  <span className="text-xs text-[#9CA3AF]">{post.readingTime} min read</span>
                </div>
                <h3 className="heading-display text-lg text-[#0D0D0D] leading-snug mb-3 group-hover:text-[#1E3A5F] transition-colors flex-1">
                  {post.title}
                </h3>
                <p className="text-sm text-[#4B5563] line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <span className="text-xs text-[#9CA3AF]">{post.publishedAt}</span>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
