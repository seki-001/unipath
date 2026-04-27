import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import CountryForm from '@/components/admin/CountryForm'

export const revalidate = 0

export default async function EditCountryPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  if (!supabase) notFound()

  const { data: country } = await supabase.from('countries').select('*').eq('id', params.id).single()
  if (!country) notFound()

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/countries" className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] hover:text-[#1E3A5F] mb-4">
          <ChevronLeft size={14} /> Back
        </Link>
        <h1 className="heading-display text-2xl text-[#0D0D0D]">Edit: {country.name}</h1>
      </div>
      <CountryForm initialData={country} mode="edit" />
    </div>
  )
}
