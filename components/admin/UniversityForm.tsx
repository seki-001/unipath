'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createBrowserClient } from '@/lib/supabase'
import { generateSlug } from '@/lib/utils/slug'
import type { University } from '@/types'
import { Loader2, Save, Eye } from 'lucide-react'

type UniversityFormData = Omit<University, 'id' | 'created_at' | 'updated_at'>

interface UniversityFormProps {
  initialData?: University
  mode: 'create' | 'edit'
}

const emptyForm: UniversityFormData = {
  name: '',
  slug: '',
  country: '',
  city: '',
  tuition_min: null,
  tuition_max: null,
  application_fee: null,
  language: '',
  programs: null,
  website: '',
  application_link: '',
  intake_dates: '',
  description: '',
  ranking: null,
  featured: false,
}

export default function UniversityForm({ initialData, mode }: UniversityFormProps) {
  const router = useRouter()
  const [form, setForm] = useState<UniversityFormData>(
    initialData
      ? {
          name: initialData.name,
          slug: initialData.slug,
          country: initialData.country,
          city: initialData.city ?? '',
          tuition_min: initialData.tuition_min,
          tuition_max: initialData.tuition_max,
          application_fee: initialData.application_fee,
          language: initialData.language ?? '',
          programs: initialData.programs,
          website: initialData.website ?? '',
          application_link: initialData.application_link ?? '',
          intake_dates: initialData.intake_dates ?? '',
          description: initialData.description ?? '',
          ranking: initialData.ranking,
          featured: initialData.featured,
        }
      : emptyForm
  )
  const [programsText, setProgramsText] = useState(
    (initialData?.programs ?? []).join(', ')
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

    const programs = programsText
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)

    const payload = {
      ...form,
      city: form.city || null,
      language: form.language || null,
      website: form.website || null,
      application_link: form.application_link || null,
      intake_dates: form.intake_dates || null,
      description: form.description || null,
      programs: programs.length > 0 ? programs : null,
    }

    const supabase = createBrowserClient()

    if (mode === 'create') {
      const { error } = await supabase.from('universities').insert([payload])
      if (error) { setError(error.message); setLoading(false); return }
    } else {
      const { error } = await supabase
        .from('universities')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('id', initialData!.id)
      if (error) { setError(error.message); setLoading(false); return }
    }

    router.push('/admin/universities')
    router.refresh()
  }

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
          <Field label="University Name *">
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              required
              placeholder="University of Nairobi"
              className="field-input"
            />
          </Field>

          <Field label="Slug (URL)" hint="Auto-generated from name">
            <div className="flex gap-2">
              <input
                type="text"
                value={form.slug}
                onChange={(e) => { setAutoSlug(false); setForm((f) => ({ ...f, slug: e.target.value })) }}
                required
                placeholder="university-of-nairobi"
                className="field-input flex-1"
              />
            </div>
          </Field>

          <Field label="Country *">
            <input
              type="text"
              value={form.country}
              onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
              required
              placeholder="Kenya"
              className="field-input"
            />
          </Field>

          <Field label="City">
            <input
              type="text"
              value={form.city ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
              placeholder="Nairobi"
              className="field-input"
            />
          </Field>

          <Field label="Language of Instruction">
            <input
              type="text"
              value={form.language ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))}
              placeholder="English"
              className="field-input"
            />
          </Field>

          <Field label="Ranking">
            <input
              type="number"
              value={form.ranking ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, ranking: e.target.value ? Number(e.target.value) : null }))}
              placeholder="e.g. 500"
              className="field-input"
            />
          </Field>
        </div>
      </div>

      {/* Financials */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#0D0D0D] uppercase tracking-wide">Tuition & Fees</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="Tuition Min (USD/yr)">
            <input
              type="number"
              value={form.tuition_min ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, tuition_min: e.target.value ? Number(e.target.value) : null }))}
              placeholder="1000"
              className="field-input"
            />
          </Field>
          <Field label="Tuition Max (USD/yr)">
            <input
              type="number"
              value={form.tuition_max ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, tuition_max: e.target.value ? Number(e.target.value) : null }))}
              placeholder="4000"
              className="field-input"
            />
          </Field>
          <Field label="Application Fee (USD)">
            <input
              type="number"
              value={form.application_fee ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, application_fee: e.target.value ? Number(e.target.value) : null }))}
              placeholder="100"
              className="field-input"
            />
          </Field>
        </div>
      </div>

      {/* Programs & Dates */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#0D0D0D] uppercase tracking-wide">Programs & Dates</h3>

        <Field label="Programs Offered" hint="Comma-separated, e.g. Engineering, Medicine, Law">
          <textarea
            value={programsText}
            onChange={(e) => setProgramsText(e.target.value)}
            rows={2}
            placeholder="Engineering, Computer Science, Medicine, Business"
            className="field-input"
          />
        </Field>

        <Field label="Intake Dates">
          <input
            type="text"
            value={form.intake_dates ?? ''}
            onChange={(e) => setForm((f) => ({ ...f, intake_dates: e.target.value }))}
            placeholder="September, January"
            className="field-input"
          />
        </Field>
      </div>

      {/* Links */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#0D0D0D] uppercase tracking-wide">Links</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Official Website">
            <input
              type="url"
              value={form.website ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
              placeholder="https://www.university.edu"
              className="field-input"
            />
          </Field>
          <Field label="Application Portal Link">
            <input
              type="url"
              value={form.application_link ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, application_link: e.target.value }))}
              placeholder="https://apply.university.edu"
              className="field-input"
            />
          </Field>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#0D0D0D] uppercase tracking-wide">Description</h3>
        <Field label="About this university (shown on detail page)">
          <textarea
            value={form.description ?? ''}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={4}
            placeholder="Brief description of the university, its strengths, and why African students should consider it..."
            className="field-input"
          />
        </Field>
      </div>

      {/* Featured */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
            className="w-4 h-4 rounded border-gray-300 text-[#1E3A5F] focus:ring-[#1E3A5F]"
          />
          <div>
            <p className="text-sm font-medium text-[#0D0D0D]">Featured on homepage</p>
            <p className="text-xs text-[#9CA3AF]">Show this university in the &ldquo;Top Universities&rdquo; section</p>
          </div>
        </label>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-3 pb-8">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-[#1E3A5F] text-white text-sm font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {loading ? 'Saving...' : mode === 'create' ? 'Add University' : 'Save Changes'}
        </button>
        {mode === 'edit' && initialData && (
          <a
            href={`/universities/${initialData.slug}`}
            target="_blank"
            className="inline-flex items-center gap-2 border border-gray-200 text-[#4B5563] text-sm font-medium px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Eye size={15} />
            View live page
          </a>
        )}
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-[#9CA3AF] hover:text-[#4B5563]"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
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
