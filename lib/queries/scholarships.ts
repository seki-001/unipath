import { createClient } from '@/lib/supabase'
import type { Scholarship } from '@/types'

export async function getScholarships(): Promise<Scholarship[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('scholarships')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return []
  return data ?? []
}

export async function getFeaturedScholarships(limit = 3): Promise<Scholarship[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('scholarships')
    .select('*')
    .eq('featured', true)
    .limit(limit)
  if (error) return []
  return data ?? []
}

export async function getScholarship(slug: string): Promise<Scholarship | null> {
  const supabase = createClient()
  if (!supabase) return null
  const { data, error } = await supabase
    .from('scholarships')
    .select('*')
    .eq('slug', slug)
    .single()
  if (error) return null
  return data
}

export async function getRelatedScholarships(country: string, excludeSlug: string): Promise<Scholarship[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('scholarships')
    .select('*')
    .eq('country', country)
    .neq('slug', excludeSlug)
    .limit(3)
  if (error) return []
  return data ?? []
}

export async function getScholarshipSlugs(): Promise<string[]> {
  const supabase = createClient()
  if (!supabase) return []
  const { data, error } = await supabase.from('scholarships').select('slug')
  if (error) return []
  return (data ?? []).map((s) => s.slug)
}
