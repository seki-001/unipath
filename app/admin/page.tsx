import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { GraduationCap, Award, Globe, Upload, Plus, ArrowRight, TrendingUp } from 'lucide-react'

export const revalidate = 0

async function getStats() {
  const supabase = createClient()
  if (!supabase) {
    return { universities: 0, scholarships: 0, countries: 0 }
  }
  const [unis, scholarships, countries] = await Promise.all([
    supabase.from('universities').select('id', { count: 'exact', head: true }),
    supabase.from('scholarships').select('id', { count: 'exact', head: true }),
    supabase.from('countries').select('id', { count: 'exact', head: true }),
  ])
  return {
    universities: unis.count ?? 0,
    scholarships: scholarships.count ?? 0,
    countries: countries.count ?? 0,
  }
}

async function getRecentUniversities() {
  const supabase = createClient()
  if (!supabase) return []
  const { data } = await supabase
    .from('universities')
    .select('id, name, country, created_at')
    .order('created_at', { ascending: false })
    .limit(5)
  return data ?? []
}

async function getRecentScholarships() {
  const supabase = createClient()
  if (!supabase) return []
  const { data } = await supabase
    .from('scholarships')
    .select('id, name, country, created_at')
    .order('created_at', { ascending: false })
    .limit(5)
  return data ?? []
}

export default async function AdminDashboard() {
  const [stats, recentUnis, recentScholarships] = await Promise.all([
    getStats().catch(() => ({ universities: 0, scholarships: 0, countries: 0 })),
    getRecentUniversities().catch(() => []),
    getRecentScholarships().catch(() => []),
  ])

  const statCards = [
    { label: 'Universities', value: stats.universities, icon: GraduationCap, href: '/admin/universities', color: 'text-[#1E3A5F] bg-blue-50' },
    { label: 'Scholarships', value: stats.scholarships, icon: Award, href: '/admin/scholarships', color: 'text-[#10B981] bg-emerald-50' },
    { label: 'Countries', value: stats.countries, icon: Globe, href: '/admin/countries', color: 'text-[#F59E0B] bg-amber-50' },
  ]

  const quickActions = [
    { href: '/admin/universities/new', label: 'Add University', icon: GraduationCap, color: 'bg-[#1E3A5F]' },
    { href: '/admin/scholarships/new', label: 'Add Scholarship', icon: Award, color: 'bg-[#10B981]' },
    { href: '/admin/upload', label: 'Import Excel', icon: Upload, color: 'bg-[#F59E0B]' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="heading-display text-2xl text-[#0D0D0D]">Dashboard</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">Manage your universities, scholarships, and countries.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all group">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon size={18} />
                </div>
                <ArrowRight size={16} className="text-[#9CA3AF] group-hover:text-[#1E3A5F] transition-colors" />
              </div>
              <div className="heading-display text-3xl text-[#0D0D0D]">{stat.value}</div>
              <div className="text-sm text-[#4B5563] mt-1">{stat.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`inline-flex items-center gap-2 ${action.color} text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity`}
            >
              <Plus size={15} />
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Universities */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <TrendingUp size={15} className="text-[#1E3A5F]" />
              <h3 className="text-sm font-semibold text-[#0D0D0D]">Recent Universities</h3>
            </div>
            <Link href="/admin/universities" className="text-xs text-[#1E3A5F] font-medium hover:underline">
              View all →
            </Link>
          </div>
          {recentUnis.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-[#9CA3AF]">
              No universities yet.{' '}
              <Link href="/admin/universities/new" className="text-[#1E3A5F] underline">Add one →</Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {recentUnis.map((u) => (
                <li key={u.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-[#0D0D0D] truncate max-w-[200px]">{u.name}</p>
                    <p className="text-xs text-[#9CA3AF]">{u.country}</p>
                  </div>
                  <Link href={`/admin/universities/${u.id}`} className="text-xs text-[#1E3A5F] font-medium hover:underline flex-shrink-0">
                    Edit
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Scholarships */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <TrendingUp size={15} className="text-[#10B981]" />
              <h3 className="text-sm font-semibold text-[#0D0D0D]">Recent Scholarships</h3>
            </div>
            <Link href="/admin/scholarships" className="text-xs text-[#1E3A5F] font-medium hover:underline">
              View all →
            </Link>
          </div>
          {recentScholarships.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-[#9CA3AF]">
              No scholarships yet.{' '}
              <Link href="/admin/scholarships/new" className="text-[#1E3A5F] underline">Add one →</Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {recentScholarships.map((s) => (
                <li key={s.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-[#0D0D0D] truncate max-w-[200px]">{s.name}</p>
                    <p className="text-xs text-[#9CA3AF]">{s.country}</p>
                  </div>
                  <Link href={`/admin/scholarships/${s.id}`} className="text-xs text-[#1E3A5F] font-medium hover:underline flex-shrink-0">
                    Edit
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
