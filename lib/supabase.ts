import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/**
 * Server-side Supabase client for the contact form.
 *
 * Uses the publishable key by default. The database only lets that key INSERT
 * into contact_submissions (see supabase/migrations/0002_*), never read, so it
 * is safe even though publishable keys are not secret. A secret key, if set,
 * takes precedence.
 *
 * Returns null when env vars are missing so the site still builds and renders.
 */
export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
