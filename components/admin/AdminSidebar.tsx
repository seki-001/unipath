'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createBrowserClient } from '@/lib/supabase'
import {
  LayoutDashboard,
  GraduationCap,
  Award,
  Globe,
  Upload,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import clsx from 'clsx'
import { useState } from 'react'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/universities', label: 'Universities', icon: GraduationCap },
  { href: '/admin/scholarships', label: 'Scholarships', icon: Award },
  { href: '/admin/countries', label: 'Countries', icon: Globe },
  { href: '/admin/upload', label: 'Import Excel', icon: Upload },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    setLoggingOut(true)
    const supabase = createBrowserClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <aside className="w-60 flex-shrink-0 min-h-screen bg-[#1E3A5F] flex flex-col">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-white/10">
        <Link href="/admin" className="heading-display text-lg text-white">
          UniPath<span className="text-[#F59E0B]">Africa</span>
        </Link>
        <p className="text-xs text-blue-300 mt-0.5">Admin Panel</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group',
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-blue-200 hover:bg-white/10 hover:text-white'
              )}
            >
              <item.icon size={17} className="flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {isActive && <ChevronRight size={14} className="opacity-60" />}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-blue-200 hover:text-white hover:bg-white/10 transition-all"
          target="_blank"
        >
          <Globe size={17} />
          View Site
        </Link>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-blue-200 hover:text-white hover:bg-white/10 transition-all disabled:opacity-50"
        >
          <LogOut size={17} />
          {loggingOut ? 'Logging out...' : 'Log Out'}
        </button>
      </div>
    </aside>
  )
}
