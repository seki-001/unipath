'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createBrowserClient } from '@/lib/supabase'
import { generateSlug } from '@/lib/utils/slug'
import type { Scholarship } from '@/types'
import { Loader2, Save, Eye } from 'lucide-react'

type ScholarshipFormData = Omit<Scholarship, 'id' | 'created_at'>

interface ScholarshipFormProps {
  initialData?: Scholarship
  mode: 'create' | 'edit'
}

const emptyForm: ScholarshipFormData = {
  name: '',
  slug: '',
  country: '',
  university: '',
  funding_type: '',
  eligibility: '',
  deadline: '',
  application_link: '',
  target_students: '',
  description: '',
  amount: 'Fully Funded',
  featured: false,
}

export default function ScholarshipForm({ initialData, mode }: ScholarshipFormProps) {
  const router = useRouter()
  const [form, setForm] = useState<ScholarshipFormData>(
    initialData
      ? {
          name: initialData.name,
          slug: initialData.slug,
          country: initialData.country,
          university: initialData.university ?? '',
          funding_type: initialData.funding_type ?? '',
          eligibility: initialData.eligibility ?? '',
          deadline: initialData.deadline ?? '',
          application_link: initialData.application_link ?? '',
          target_students: initialData.target_students ?? '',
          description: initialData.description ?? '',
          amount: initialData.amount ?? 'Fully Funded',
          featured: initialData.featured,
        }
      : emptyForm
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [autoSlug, setAutoSlug] = useState(mode === 'create')

  function handleNameChange(name: string) {
    setForm((f) => ({
      ...f,
      name,
      slug: autoSlug ? generateSlug(name) : f.slug,
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const payload = {
      ...form,
      university: form.university || null,
      funding_type: form.funding_type || null,
      eligibility: form.eligibility || null,
      deadline: form.deadline || null,
      application_link: form.application_link || null,
      target_students: form.target_students || null,
      description: form.description || null,
      amount: form.amount || 'Fully Funded',
    }

    const supabase = createBrowserClient()

    if (mode === 'create') {
      const { error } = await supabase.from('scholarships').insert([payload])
      if (error) { setError(error.message); setLoading(false); return }
    } else {
      const { error } = await supabase
        .from('scholarships')
        .update(payload)
        .eq('id', initialData!.id)
      if (error) { setError(error.message); setLoading(false); return }
    }

    router.push('/admin/scholarships')
    router.refresh()
  }

  const f = (field: keyof ScholarshipFormData) => ({
    value: String(form[field] ?? ''),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value })),
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Basic Info */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#0D0D0D] uppercase tracking-wide">Basic Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Scholarship Name *">
            <input type="text" {...f('name')} onChange={(e) => handleNameChange(e.target.value)} required placeholder="DAAD Scholarship" className="field-input" />
          </Field>
          <Field label="Slug" hint="Auto-generated">
            <input
              type="text"
              value={form.slug}
              onChange={(e) => { setAutoSlug(false); setForm((p) => ({ ...p, slug: e.target.value })) }}
              required
              className="field-input"
            />
          </Field>
          <Field label="Country *">
            <input type="text" {...f('country')} required placeholder="Germany" className="field-input" />
          </Field>
          <Field label="Administering University/Org">
            <input type="text" {...f('university')} placeholder="DAAD / German Government" className="field-input" />
          </Field>
          <Field label="Funding Type">
            <input type="text" {...f('funding_type')} placeholder="Fully Funded" className="field-input" />
          </Field>
          <Field label="Amount / Coverage">
            <input type="text" {...f('amount')} placeholder="Tuition + €934/month stipend" className="field-input" />
          </Field>
          <Field label="Target Students">
            <input type="text" {...f('target_students')} placeholder="African students, Postgraduate" className="field-input" />
          </Field>
          <Field label="Deadline">
            <input type="text" {...f('deadline')} placeholder="November 2025" className="field-input" />
          </Field>
        </div>
      </div>

      {/* Details */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#0D0D0D] uppercase tracking-wide">Details</h3>
        <Field label="Eligibility Requirements">
          <textarea {...f('eligibility')} rows={3} placeholder="Bachelor's degree required; 2+ years work experience..." className="field-input" />
        </Field>
        <Field label="Description (shown on detail page)">
          <textarea {...f('description')} rows={4} placeholder="Detailed description of the scholarship, what it covers, and why it's valuable for African students..." className="field-input" />
        </Field>
        <Field label="Application Link">
          <input type="url" {...f('application_link')} placeholder="https://www.daad.de/apply" className="field-input" />
        </Field>
      </div>

      {/* Featured */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
            className="w-4 h-4 rounded border-gray-300 text-[#1E3A5F] focus:ring-[#1E3A5F]"
          />
          <div>
            <p className="text-sm font-medium text-[#0D0D0D]">Featured on homepage</p>
            <p className="text-xs text-[#9CA3AF]">Show in the &ldquo;Scholarships&rdquo; section on the homepage</p>
          </div>
        </label>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-3 pb-8">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-[#10B981] text-white text-sm font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {loading ? 'Saving...' : mode === 'create' ? 'Add Scholarship' : 'Save Changes'}
        </button>
        {mode === 'edit' && initialData && (
          <a
            href={`/scholarships/${initialData.slug}`}
            target="_blank"
            className="inline-flex items-center gap-2 border border-gray-200 text-[#4B5563] text-sm font-medium px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Eye size={15} /> View live page
          </a>
        )}
        <button type="button" onClick={() => router.back()} className="text-sm text-[#9CA3AF] hover:text-[#4B5563]">
          Cancel
        </button>
      </div>
    </form>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#4B5563] mb-1.5">
        {label}
        {hint && <span className="font-normal text-[#9CA3AF] ml-1">— {hint}</span>}
      </label>
      {children}
    </div>
  )
}
