/**
 * Import universities from universities_data_clean.xlsx
 * Run: npx ts-node --project tsconfig.scripts.json scripts/import-universities.ts
 */

import * as XLSX from 'xlsx'
import path from 'path'
import { createClient } from '@supabase/supabase-js'
import { generateSlug } from '../lib/utils/slug'
import * as dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

function parseTuition(raw: string | undefined): { min: number | null; max: number | null } {
  if (!raw) return { min: null, max: null }
  const str = String(raw).replace(/[^0-9\-]/g, '')
  const parts = str.split('-')
  if (parts.length === 2) {
    const min = parseInt(parts[0], 10)
    const max = parseInt(parts[1], 10)
    return {
      min: isNaN(min) ? null : min,
      max: isNaN(max) ? null : max,
    }
  }
  const single = parseInt(str, 10)
  if (!isNaN(single)) return { min: single, max: single }
  return { min: null, max: null }
}

async function main() {
  const filePath = path.resolve(process.cwd(), 'universities_data_clean.xlsx')
  const wb = XLSX.readFile(filePath)
  const ws = wb.Sheets[wb.SheetNames[0]]
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws)

  const seen = new Set<string>()
  const toUpsert: Record<string, unknown>[] = []

  for (const row of rows) {
    const name = String(row['Name'] ?? row['name'] ?? '').trim()
    if (!name) continue
    // Deduplicate by name
    const normalizedName = name.toLowerCase()
    if (seen.has(normalizedName)) continue
    seen.add(normalizedName)

    const tuitionRaw = String(row['Tuition Range (USD/year)'] ?? row['tuition_range'] ?? '')
    const { min, max } = parseTuition(tuitionRaw)

    const programsRaw = String(row['Programs Offered'] ?? row['programs'] ?? '')
    const programs = programsRaw
      ? programsRaw.split(',').map((p: string) => p.trim()).filter(Boolean)
      : []

    const appFeeRaw = row['Application Fee (USD)'] ?? row['application_fee']
    const appFee = appFeeRaw !== undefined ? parseInt(String(appFeeRaw), 10) : null

    toUpsert.push({
      name,
      slug: generateSlug(name),
      country: String(row['Country'] ?? row['country'] ?? '').trim(),
      city: String(row['City'] ?? row['city'] ?? '').trim() || null,
      tuition_min: isNaN(min as number) ? null : min,
      tuition_max: isNaN(max as number) ? null : max,
      application_fee: appFee !== null && !isNaN(appFee) ? appFee : null,
      language: String(row['Language of Instruction'] ?? row['language'] ?? '').trim() || null,
      programs: programs.length > 0 ? programs : null,
      website: String(row['Website'] ?? row['website'] ?? '').trim() || null,
      application_link: String(row['Application Link'] ?? row['application_link'] ?? '').trim() || null,
      intake_dates: String(row['Intake Dates'] ?? row['intake_dates'] ?? '').trim() || null,
      description: null,
      featured: false,
    })
  }

  console.log(`Upserting ${toUpsert.length} universities...`)

  const { error } = await supabase
    .from('universities')
    .upsert(toUpsert, { onConflict: 'slug' })

  if (error) {
    console.error('Error upserting universities:', error)
    process.exit(1)
  }

  console.log(`✅ Successfully imported ${toUpsert.length} universities`)
}

main().catch(console.error)
