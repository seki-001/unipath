import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js'
import { createBrowserClient as createSSRBrowserClient, createServerClient } from '@supabase/ssr'
import type { NextRequest, NextResponse } from 'next/server'

function getSupabaseUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || undefined
}

function getSupabaseAnonKey(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || undefined
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseAnonKey())
}

/** Server / RSC client. Returns `null` when env is missing (e.g. CI build without secrets). */
export function createClient(): SupabaseClient | null {
  const url = getSupabaseUrl()
  const key = getSupabaseAnonKey()
  if (!url || !key) return null
  return createSupabaseClient(url, key)
}

const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

export function createAdminClient(): SupabaseClient | null {
  const url = getSupabaseUrl()
  const key = getSupabaseAnonKey()
  if (!url || !key) return null
  if (supabaseServiceKey) {
    return createSupabaseClient(url, supabaseServiceKey)
  }
  return createSupabaseClient(url, key)
}

/** Browser client — call only when `isSupabaseConfigured()` is true (e.g. after mount). */
export function createBrowserClient() {
  const url = getSupabaseUrl()
  const key = getSupabaseAnonKey()
  if (!url || !key) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment.'
    )
  }
  return createSSRBrowserClient(url, key)
}

export function createMiddlewareClient(request: NextRequest, response: NextResponse) {
  const url = getSupabaseUrl()
  const key = getSupabaseAnonKey()
  if (!url || !key) {
    throw new Error('Supabase env missing in middleware')
  }
  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        )
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        )
      },
    },
  })
}
