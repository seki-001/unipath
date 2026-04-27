import type { Metadata } from 'next'
import AdminSidebar from '@/components/admin/AdminSidebar'

export const metadata: Metadata = {
  title: { default: 'Admin — UniPathAfrica', template: '%s — Admin' },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen bg-[#F8F9FB] flex"
      style={{ paddingTop: 0, marginTop: '-64px' }}
    >
      <AdminSidebar />
      <main className="flex-1 min-w-0 overflow-auto pt-0">
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
