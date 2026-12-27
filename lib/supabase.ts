// lib/supabase.ts
// ─────────────────────────────────────────────────────────────
// BROWSER-SAFE SUPABASE CLIENT
//
// Uses ONLY the public Supabase URL and anon key.
// Database access must be protected by Row Level Security (RLS).
//
// SECURITY:
// - Never import the service-role key here.
// - Never hardcode keys in this file.
// - Keys come from Vercel env vars / .env.local.
// ─────────────────────────────────────────────────────────────

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Read public env vars. If missing, fail loudly at runtime
// rather than silently creating a broken client.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // This error is intentional: it tells the buyer/developer
  // that environment variables are not configured yet.
  // It does not expose any secret values.
  throw new Error(
    "Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel (or .env.local)."
  );
}

// Singleton browser client. Reused across the app.
export const supabase: SupabaseClient = createClient(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      // Persist session in browser storage; refresh automatically.
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);
