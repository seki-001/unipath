import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { createBrowserClient as createSSRBrowserClient, createServerClient } from '@supabase/ssr'
import type { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Basic client (server RSC / scripts — no cookie auth)
export function createClient() {
  return createSupabaseClient(supabaseUrl, supabaseAnonKey)
}

// Service role client (admin writes — bypasses RLS)
export function createAdminClient() {
  if (!supabaseServiceKey) {
    // Fall back to anon key if service key not set (dev convenience)
    return createSupabaseClient(supabaseUrl, supabaseAnonKey)
  }
  return createSupabaseClient(supabaseUrl, supabaseServiceKey)
}

// Browser client with auth (client components only)
export function createBrowserClient() {
  return createSSRBrowserClient(supabaseUrl, supabaseAnonKey)
}

// Middleware client
export function createMiddlewareClient(request: NextRequest, response: NextResponse) {
  return createServerClient(supabaseUrl, supabaseAnonKey, {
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
