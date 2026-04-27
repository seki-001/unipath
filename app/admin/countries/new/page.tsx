import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import CountryForm from '@/components/admin/CountryForm'

export default function NewCountryPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/countries" className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-[#1E3A5F] mb-4">
          <ChevronLeft size={14} /> Back
        </Link>
        <h1 className="heading-display text-2xl text-[#0D0D0D]">Add Country</h1>
      </div>
      <CountryForm mode="create" />
    </div>
  )
}
