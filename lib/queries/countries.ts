import { createClient } from '@/lib/supabase'
import type { Country } from '@/types'

export async function getCountries(): Promise<Country[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .order('university_count', { ascending: false })
  if (error) return []
  return data ?? []
}

export async function getCountry(slug: string): Promise<Country | null> {
  const supabase = createClient()
  if (!supabase) return null
  const { data, error } = await supabase
    .from('countries')
    .select('*')
    .eq('slug', slug)
    .single()
  if (error) return null
  return data
}

export async function getCountrySlugs(): Promise<string[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase.from('countries').select('slug')
  if (error) return []
  return (data ?? []).map((c) => c.slug)
}
