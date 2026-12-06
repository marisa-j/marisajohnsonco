import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase project for marisajohnson.co ("marisa-j's Project").
 *
 * The publishable key is designed to be public (it ships in browser code on
 * most Supabase sites). The database only lets it INSERT into
 * contact_submissions, never read (see supabase/migrations/0002_*), so it is
 * safe to keep in the repo. Environment variables, if set in Vercel or
 * .env.local, override these defaults.
 */
const DEFAULT_SUPABASE_URL = "https://inibonerisgcfuwzwyiu.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ELPUvslO0Au9xqq_-0LFGw_Ei5BIxQr";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    DEFAULT_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
