'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createBrowserClient } from '@/lib/supabase'
import { generateSlug } from '@/lib/utils/slug'
import type { Country } from '@/types'
import { Loader2, Save, Eye } from 'lucide-react'

type CountryFormData = Omit<Country, 'id'>

interface CountryFormProps {
  initialData?: Country
  mode: 'create' | 'edit'
}

const emptyForm: CountryFormData = {
  name: '', slug: '', flag_code: '',
  avg_tuition_min: null, avg_tuition_max: null,
  cost_of_living: '', language: '', visa_info: '',
  description: '', university_count: 0, scholarship_count: 0,
}

export default function CountryForm({ initialData, mode }: CountryFormProps) {
  const router = useRouter()
  const [form, setForm] = useState<CountryFormData>(initialData ?? emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [autoSlug, setAutoSlug] = useState(mode === 'create')

  function set<K extends keyof CountryFormData>(key: K, value: CountryFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const payload = {
      ...form,
      flag_code: form.flag_code || null,
      cost_of_living: form.cost_of_living || null,
      language: form.language || null,
      visa_info: form.visa_info || null,
      description: form.description || null,
    }

    const supabase = createBrowserClient()

    if (mode === 'create') {
      const { error } = await supabase.from('countries').insert([payload])
      if (error) { setError(error.message); setLoading(false); return }
    } else {
      const { error } = await supabase.from('countries').update(payload).eq('id', initialData!.id)
      if (error) { setError(error.message); setLoading(false); return }
    }

    router.push('/admin/countries')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>
      )}

      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[#0D0D0D]">Basic Info</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Country Name *</label>
            <input type="text" value={form.name} onChange={(e) => { set('name', e.target.value); if (autoSlug) set('slug', generateSlug(e.target.value)) }} required className="field-input" placeholder="Germany" />
          </div>
          <div>
            <label className="label">Slug</label>
            <input type="text" value={form.slug} onChange={(e) => { setAutoSlug(false); set('slug', e.target.value) }} required className="field-input" />
          </div>
          <div>
            <label className="label">Language</label>
            <input type="text" value={form.language ?? ''} onChange={(e) => set('language', e.target.value)} className="field-input" placeholder="German / English" />
          </div>
          <div>
            <label className="label">Cost of Living</label>
            <input type="text" value={form.cost_of_living ?? ''} onChange={(e) => set('cost_of_living', e.target.value)} className="field-input" placeholder="~€800–€1,200/month" />
          </div>
          <div>
            <label className="label">Avg Tuition Min (USD)</label>
            <input type="number" value={form.avg_tuition_min ?? ''} onChange={(e) => set('avg_tuition_min', e.target.value ? Number(e.target.value) : null)} className="field-input" placeholder="0" />
          </div>
          <div>
            <label className="label">Avg Tuition Max (USD)</label>
            <input type="number" value={form.avg_tuition_max ?? ''} onChange={(e) => set('avg_tuition_max', e.target.value ? Number(e.target.value) : null)} className="field-input" placeholder="3000" />
          </div>
          <div>
            <label className="label">University Count</label>
            <input type="number" value={form.university_count} onChange={(e) => set('university_count', Number(e.target.value))} className="field-input" />
          </div>
          <div>
            <label className="label">Scholarship Count</label>
            <input type="number" value={form.scholarship_count} onChange={(e) => set('scholarship_count', Number(e.target.value))} className="field-input" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[#0D0D0D]">Content</h3>
        <div>
          <label className="label">Description / Why Study Here</label>
          <textarea value={form.description ?? ''} onChange={(e) => set('description', e.target.value)} rows={4} className="field-input" placeholder="Why should African students consider studying here..." />
        </div>
        <div>
          <label className="label">Visa Information</label>
          <textarea value={form.visa_info ?? ''} onChange={(e) => set('visa_info', e.target.value)} rows={2} className="field-input" placeholder="Student visa requirements, processing time..." />
        </div>
      </div>

      <div className="flex items-center gap-3 pb-8">
        <button type="submit" disabled={loading} className="inline-flex items-center gap-2 bg-[#F59E0B] text-[#0D0D0D] text-sm font-semibold px-6 py-3 rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity">
          {loading ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {loading ? 'Saving...' : mode === 'create' ? 'Add Country' : 'Save Changes'}
        </button>
        {mode === 'edit' && initialData && (
          <a href={`/countries/${initialData.slug}`} target="_blank" className="inline-flex items-center gap-2 border border-gray-200 text-[#4B5563] text-sm font-medium px-4 py-3 rounded-lg hover:bg-gray-50">
            <Eye size={15} /> View live
          </a>
        )}
        <button type="button" onClick={() => router.back()} className="text-sm text-[#9CA3AF] hover:text-[#4B5563]">Cancel</button>
      </div>
    </form>
  )
}
