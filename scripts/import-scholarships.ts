/**
 * Import scholarships from scholarships_data.xlsx
 * Run: npx ts-node --project tsconfig.scripts.json scripts/import-scholarships.ts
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

function cleanScholarshipName(raw: string): string {
  // Strip " #N" suffixes e.g. "DAAD Scholarship #10" → "DAAD Scholarship"
  return raw.replace(/\s+#\d+$/, '').trim()
}

async function main() {
  const filePath = path.resolve(process.cwd(), 'scholarships_data.xlsx')
  const wb = XLSX.readFile(filePath)
  const ws = wb.Sheets[wb.SheetNames[0]]
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws)

  const seen = new Set<string>()
  const toUpsert: Record<string, unknown>[] = []

  for (const row of rows) {
    const rawName = String(row['Name'] ?? row['name'] ?? '').trim()
    if (!rawName) continue

    const name = cleanScholarshipName(rawName)
    const normalizedName = name.toLowerCase()
    if (seen.has(normalizedName)) continue
    seen.add(normalizedName)

    toUpsert.push({
      name,
      slug: generateSlug(name),
      country: String(row['Country'] ?? row['country'] ?? '').trim(),
      university: String(row['University'] ?? row['university'] ?? '').trim() || null,
      funding_type: String(row['Funding Type'] ?? row['funding_type'] ?? '').trim() || null,
      eligibility: String(row['Eligibility'] ?? row['eligibility'] ?? '').trim() || null,
      deadline: String(row['Deadline'] ?? row['deadline'] ?? '').trim() || null,
      application_link: String(row['Application Link'] ?? row['application_link'] ?? '').trim() || null,
      target_students: String(row['Target Students'] ?? row['target_students'] ?? '').trim() || null,
      description: null,
      amount: String(row['Amount'] ?? row['amount'] ?? '').trim() || 'Fully Funded',
      featured: false,
    })
  }

  console.log(`Upserting ${toUpsert.length} scholarships...`)

  const { error } = await supabase
    .from('scholarships')
    .upsert(toUpsert, { onConflict: 'slug' })

  if (error) {
    console.error('Error upserting scholarships:', error)
    process.exit(1)
  }

  console.log(`✅ Successfully imported ${toUpsert.length} scholarships`)
}

main().catch(console.error)
