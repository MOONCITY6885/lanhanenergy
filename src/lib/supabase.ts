import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

/**
 * Server-side Supabase client（仅用于 API Route/Server Component）。
 * 优先使用 Service Role Key（绕过 RLS）；未配置时回退到 Anon Key。
 * 未配置环境变量时返回 null，方便上层优雅降级。
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (cached) return cached;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const key = serviceKey || anonKey;

  const isPlaceholder = (value: string | undefined) =>
    !value || value.includes("your-") || value.includes("your-project");

  if (isPlaceholder(url) || isPlaceholder(key)) return null;

  cached = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cached;
}