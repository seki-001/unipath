'use client'

import { useState, useRef } from 'react'
import * as XLSX from 'xlsx'
import { createBrowserClient } from '@/lib/supabase'
import { generateSlug } from '@/lib/utils/slug'
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, X, Loader2 } from 'lucide-react'

type ImportType = 'universities' | 'scholarships'

interface ParsedRow {
  [key: string]: string | number | boolean | null | string[]
}

interface ImportResult {
  total: number
  inserted: number
  skipped: number
  errors: string[]
}

// ─── Column aliases ─────────────────────────────────────────────────────────
function col(row: Record<string, unknown>, ...keys: string[]): string {
  for (const k of keys) {
    const v = row[k] ?? row[k.toLowerCase()] ?? row[k.toUpperCase()]
    if (v !== undefined && v !== null && String(v).trim() !== '') return String(v).trim()
  }
  return ''
}

function parseUniversityRow(raw: Record<string, unknown>): ParsedRow | null {
  const name = col(raw, 'Name', 'University Name', 'university')
  if (!name) return null

  const tuitionRaw = col(raw, 'Tuition Range (USD/year)', 'Tuition Range', 'tuition_range', 'Tuition')
  const tuitionMatch = tuitionRaw.replace(/[^0-9\-]/g, '').split('-')
  const tuitionMin = tuitionMatch[0] ? parseInt(tuitionMatch[0], 10) : null
  const tuitionMax = tuitionMatch[1] ? parseInt(tuitionMatch[1], 10) : tuitionMin

  const programsRaw = col(raw, 'Programs Offered', 'Programs', 'programs')
  const programs = programsRaw ? programsRaw.split(',').map((p) => p.trim()).filter(Boolean) : null

  const appFeeRaw = col(raw, 'Application Fee (USD)', 'Application Fee', 'application_fee')
  const appFee = appFeeRaw ? parseInt(appFeeRaw.replace(/[^0-9]/g, ''), 10) : null

  return {
    name,
    slug: generateSlug(name),
    country: col(raw, 'Country', 'country'),
    city: col(raw, 'City', 'city') || null,
    tuition_min: isNaN(tuitionMin as number) ? null : tuitionMin,
    tuition_max: isNaN(tuitionMax as number) ? null : tuitionMax,
    application_fee: appFee && !isNaN(appFee) ? appFee : null,
    language: col(raw, 'Language of Instruction', 'Language', 'language') || null,
    programs: programs && programs.length > 0 ? programs : null,
    website: col(raw, 'Website', 'website') || null,
    application_link: col(raw, 'Application Link', 'application_link') || null,
    intake_dates: col(raw, 'Intake Dates', 'intake_dates') || null,
    description: null,
    featured: false,
  }
}

function parseScholarshipRow(raw: Record<string, unknown>): ParsedRow | null {
  const rawName = col(raw, 'Name', 'Scholarship Name', 'scholarship')
  if (!rawName) return null
  // Strip "#N" suffixes
  const name = rawName.replace(/\s+#\d+$/, '').trim()

  return {
    name,
    slug: generateSlug(name),
    country: col(raw, 'Country', 'country'),
    university: col(raw, 'University', 'university') || null,
    funding_type: col(raw, 'Funding Type', 'funding_type') || 'Fully Funded',
    eligibility: col(raw, 'Eligibility', 'eligibility') || null,
    deadline: col(raw, 'Deadline', 'deadline') || null,
    application_link: col(raw, 'Application Link', 'application_link') || null,
    target_students: col(raw, 'Target Students', 'target_students') || null,
    description: null,
    amount: col(raw, 'Amount', 'amount') || 'Fully Funded',
    featured: false,
  }
}

export default function ExcelUploader() {
  const [importType, setImportType] = useState<ImportType>('universities')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<ParsedRow[]>([])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ImportResult | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  function parseFile(f: File) {
    setFile(f)
    setResult(null)
    const reader = new FileReader()
    reader.onload = (e) => {
      const data = new Uint8Array(e.target!.result as ArrayBuffer)
      const wb = XLSX.read(data, { type: 'array' })
      const ws = wb.Sheets[wb.SheetNames[0]]
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws)

      const parsed = importType === 'universities'
        ? rows.map(parseUniversityRow).filter(Boolean) as ParsedRow[]
        : dedupeBySlug(rows.map(parseScholarshipRow).filter(Boolean) as ParsedRow[])

      setPreview(parsed.slice(0, 5))
    }
    reader.readAsArrayBuffer(f)
  }

  function dedupeBySlug(rows: ParsedRow[]): ParsedRow[] {
    const seen = new Set<string>()
    return rows.filter((r) => {
      const slug = String(r.slug)
      if (seen.has(slug)) return false
      seen.add(slug)
      return true
    })
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f) parseFile(f)
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (f) parseFile(f)
  }

  async function handleImport() {
    if (!file) return
    setLoading(true)
    setResult(null)

    const reader = new FileReader()
    reader.onload = async (e) => {
      const data = new Uint8Array(e.target!.result as ArrayBuffer)
      const wb = XLSX.read(data, { type: 'array' })
      const ws = wb.Sheets[wb.SheetNames[0]]
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws)

      const parsed = importType === 'universities'
        ? rows.map(parseUniversityRow).filter(Boolean) as ParsedRow[]
        : dedupeBySlug(rows.map(parseScholarshipRow).filter(Boolean) as ParsedRow[])

      const supabase = createBrowserClient()
      const errors: string[] = []
      let inserted = 0
      let skipped = 0

      // Batch upsert in chunks of 50
      const CHUNK = 50
      for (let i = 0; i < parsed.length; i += CHUNK) {
        const chunk = parsed.slice(i, i + CHUNK)
        const { error } = await supabase
          .from(importType)
          .upsert(chunk as Record<string, unknown>[], { onConflict: 'slug' })
        if (error) {
          errors.push(`Chunk ${i}–${i + CHUNK}: ${error.message}`)
          skipped += chunk.length
        } else {
          inserted += chunk.length
        }
      }

      setResult({ total: parsed.length, inserted, skipped, errors })
      setLoading(false)
    }
    reader.readAsArrayBuffer(file)
  }

  function reset() {
    setFile(null)
    setPreview([])
    setResult(null)
    if (fileRef.current) fileRef.current.value = ''
  }

  const previewCols = importType === 'universities'
    ? ['name', 'country', 'city', 'tuition_min', 'tuition_max', 'language']
    : ['name', 'country', 'funding_type', 'deadline', 'target_students']

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Type selector */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-card p-6">
        <h3 className="text-sm font-semibold text-[#0D0D0D] mb-4">What are you importing?</h3>
        <div className="flex gap-3">
          {(['universities', 'scholarships'] as ImportType[]).map((type) => (
            <button
              key={type}
              onClick={() => { setImportType(type); reset() }}
              className={`px-5 py-2.5 rounded-lg border text-sm font-medium capitalize transition-all ${
                importType === type
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'border-gray-200 text-[#4B5563] hover:border-[#1E3A5F]/40 hover:bg-gray-50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Column guide */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-xs font-semibold text-[#1E3A5F] uppercase tracking-wide mb-2">Expected columns ({importType})</p>
        {importType === 'universities' ? (
          <p className="text-xs text-[#1E3A5F]/70">
            <strong>Name</strong> · Country · City · Tuition Range (USD/year) · Application Fee (USD) · Language of Instruction · Programs Offered · Website · Application Link · Intake Dates
          </p>
        ) : (
          <p className="text-xs text-[#1E3A5F]/70">
            <strong>Name</strong> · Country · University · Funding Type · Eligibility · Deadline · Application Link · Target Students · Amount
          </p>
        )}
      </div>

      {/* Drop zone */}
      {!file ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
            dragOver ? 'border-[#1E3A5F] bg-blue-50' : 'border-gray-200 hover:border-[#1E3A5F]/50 hover:bg-gray-50'
          }`}
        >
          <FileSpreadsheet size={40} className="mx-auto text-[#9CA3AF] mb-3" />
          <p className="text-sm font-medium text-[#4B5563] mb-1">Drop your Excel file here</p>
          <p className="text-xs text-[#9CA3AF]">or click to browse · .xlsx, .xls supported</p>
          <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={handleFileChange} className="hidden" />
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-xl shadow-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FileSpreadsheet size={20} className="text-[#10B981]" />
              <div>
                <p className="text-sm font-medium text-[#0D0D0D]">{file.name}</p>
                <p className="text-xs text-[#9CA3AF]">{(file.size / 1024).toFixed(1)} KB · Preview: {preview.length} rows shown</p>
              </div>
            </div>
            <button onClick={reset} className="p-1.5 text-[#9CA3AF] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
              <X size={16} />
            </button>
          </div>

          {/* Preview table */}
          {preview.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-gray-100 mb-4">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {previewCols.map((c) => (
                      <th key={c} className="text-left px-3 py-2 text-[#9CA3AF] font-semibold uppercase tracking-wide">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {preview.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      {previewCols.map((c) => (
                        <td key={c} className="px-3 py-2 text-[#4B5563] max-w-[120px] truncate">
                          {Array.isArray(row[c]) ? (row[c] as string[]).join(', ') : String(row[c] ?? '—')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <button
            onClick={handleImport}
            disabled={loading}
            className="inline-flex items-center gap-2 bg-[#1E3A5F] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
            {loading ? 'Importing...' : `Import ${importType}`}
          </button>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className={`rounded-xl border p-5 ${result.errors.length === 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
          <div className="flex items-center gap-2 mb-3">
            {result.errors.length === 0
              ? <CheckCircle size={18} className="text-[#10B981]" />
              : <AlertCircle size={18} className="text-amber-600" />}
            <span className="font-semibold text-sm text-[#0D0D0D]">Import Complete</span>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-3">
            <div className="text-center">
              <p className="heading-display text-2xl text-[#0D0D0D]">{result.total}</p>
              <p className="text-xs text-[#9CA3AF]">Total rows</p>
            </div>
            <div className="text-center">
              <p className="heading-display text-2xl text-[#10B981]">{result.inserted}</p>
              <p className="text-xs text-[#9CA3AF]">Upserted</p>
            </div>
            <div className="text-center">
              <p className="heading-display text-2xl text-amber-600">{result.skipped}</p>
              <p className="text-xs text-[#9CA3AF]">Errors</p>
            </div>
          </div>
          {result.errors.length > 0 && (
            <div className="text-xs text-red-600 space-y-1">
              {result.errors.map((e, i) => <p key={i}>{e}</p>)}
            </div>
          )}
          <button onClick={reset} className="mt-3 text-sm text-[#1E3A5F] hover:underline">
            Import another file →
          </button>
        </div>
      )}
    </div>
  )
}
