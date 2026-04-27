import { createClient } from '@/lib/supabase'
import type { University } from '@/types'

export async function getUniversities(): Promise<University[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('universities')
    .select('*')
    .order('ranking', { ascending: true, nullsFirst: false })
  if (error) return []
  return data ?? []
}

export async function getFeaturedUniversities(limit = 6): Promise<University[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('universities')
    .select('*')
    .eq('featured', true)
    .limit(limit)
    .order('ranking', { ascending: true, nullsFirst: false })
  if (error) return []
  return data ?? []
}

export async function getUniversity(slug: string): Promise<University | null> {
  const supabase = createClient()
  if (!supabase) return null
  const { data, error } = await supabase
    .from('universities')
    .select('*')
    .eq('slug', slug)
    .single()
  if (error) return null
  return data
}

export async function getUniversitiesByCountry(country: string, excludeSlug?: string): Promise<University[]> {
  const supabase = createClient()
  if (!supabase) return []
  let query = supabase
    .from('universities')
    .select('*')
    .eq('country', country)
    .limit(3)
  if (excludeSlug) {
    query = query.neq('slug', excludeSlug)
  }
  const { data, error } = await query
  if (error) return []
  return data ?? []
}

export async function getUniversitySlugs(): Promise<string[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase.from('universities').select('slug')
  if (error) return []
  return (data ?? []).map((u) => u.slug)
}
